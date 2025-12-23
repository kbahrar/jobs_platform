import { FastifyInstance } from 'fastify';
import { db } from '../db/index.js';
import { applications, positions, departments } from '../db/schema.js';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { writeFile, mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { randomUUID } from 'crypto';
import { fileURLToPath } from 'url';
import { readFileSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const applicationSchema = z.object({
  fullName: z.string().min(1),
  email: z.string().email(),
  positionId: z.number().optional(),
  isSpontaneous: z.boolean().default(false),
});

export async function applicationRoutes(fastify: FastifyInstance) {
  // Submit application
  fastify.post('/applications', async (request, reply) => {
    try {
      const data = await request.file();
      
      if (!data) {
        return reply.code(400).send({ error: 'No file uploaded' });
      }

      // Parse form fields - Fastify multipart stores fields differently
      const fields = data.fields as any;
      const fullName = (fields.fullName?.value || fields.fullName) as string;
      const email = (fields.email?.value || fields.email) as string;
      const positionId = (fields.positionId?.value || fields.positionId) as string | undefined;
      const isSpontaneousValue = fields.isSpontaneous?.value || fields.isSpontaneous;
      const isSpontaneous = isSpontaneousValue === 'true' || !positionId;

      // Validate
      if (!fullName || !email) {
        return reply.code(400).send({ error: 'Full name and email are required' });
      }

      // Validate file
      if (data.mimetype !== 'application/pdf') {
        return reply.code(400).send({ error: 'Only PDF files are allowed' });
      }

      // Get file buffer
      const chunks: Buffer[] = [];
      for await (const chunk of data.file) {
        chunks.push(chunk);
      }
      const buffer = Buffer.concat(chunks);
      
      if (buffer.length > 2 * 1024 * 1024) {
        return reply.code(400).send({ error: 'File size must be less than 2MB' });
      }

      // Save file
      const uploadDir = process.env.UPLOAD_DIR || join(__dirname, '../../uploads');
      await mkdir(uploadDir, { recursive: true });
      
      const fileName = `${randomUUID()}.pdf`;
      const filePath = join(uploadDir, fileName);

      await writeFile(filePath, buffer);

      // Save application to database - store relative path for serving
      const relativePath = `uploads/${fileName}`;
      const result = await db
        .insert(applications)
        .values({
          fullName,
          email,
          positionId: positionId ? parseInt(positionId) : null,
          resumePath: relativePath,
          isSpontaneous: isSpontaneous ? 1 : 0,
        })
        .returning();

      return { success: true, id: result[0].id };
    } catch (error) {
      console.error('Application submission error:', error);
      return reply.code(500).send({ error: 'Failed to submit application' });
    }
  });

  // Get all applications (admin)
  fastify.get('/admin/applications', async (request, reply) => {
    const result = await db
      .select({
        id: applications.id,
        fullName: applications.fullName,
        email: applications.email,
        resumePath: applications.resumePath,
        isSpontaneous: applications.isSpontaneous,
        createdAt: applications.createdAt,
        position: {
          id: positions.id,
          title: positions.title,
        },
        department: {
          id: departments.id,
          name: departments.name,
        },
      })
      .from(applications)
      .leftJoin(positions, eq(applications.positionId, positions.id))
      .leftJoin(departments, eq(positions.departmentId, departments.id))
      .orderBy(applications.createdAt);

    return result;
  });

  // Serve uploaded files
  fastify.get('/uploads/:filename', async (request, reply) => {
    const { filename } = request.params as { filename: string };
    const uploadDir = process.env.UPLOAD_DIR || join(__dirname, '../../uploads');
    const filePath = join(uploadDir, filename);
    
    try {
      const file = readFileSync(filePath);
      reply.type('application/pdf');
      return file;
    } catch (error) {
      return reply.code(404).send({ error: 'File not found' });
    }
  });
}

