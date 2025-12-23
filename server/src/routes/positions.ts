import { FastifyInstance } from 'fastify';
import { db } from '../db/index.js';
import { positions, departments } from '../db/schema.js';
import { eq } from 'drizzle-orm';
import { z } from 'zod';

const positionSchema = z.object({
  title: z.string().min(1),
  departmentId: z.number(),
  workType: z.string().min(1),
  location: z.string().min(1),
  description: z.string().min(1),
  whatWeDo: z.string().optional(),
  yourMission: z.string().optional(),
  yourProfile: z.string().optional(),
  techStack: z.string().optional(),
  whatWeOffer: z.string().optional(),
});

export async function positionRoutes(fastify: FastifyInstance) {
  // Get all positions with department info
  fastify.get('/positions', async (request, reply) => {
    const { department } = request.query as { department?: string };
    
    let query = db
      .select({
        id: positions.id,
        title: positions.title,
        workType: positions.workType,
        location: positions.location,
        description: positions.description,
        whatWeDo: positions.whatWeDo,
        yourMission: positions.yourMission,
        yourProfile: positions.yourProfile,
        techStack: positions.techStack,
        whatWeOffer: positions.whatWeOffer,
        createdAt: positions.createdAt,
        department: {
          id: departments.id,
          name: departments.name,
        },
      })
      .from(positions)
      .leftJoin(departments, eq(positions.departmentId, departments.id));

    if (department && department !== 'all') {
      query = query.where(eq(departments.name, department));
    }

    const result = await query;
    return result;
  });

  // Get single position by ID
  fastify.get('/positions/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    
    const result = await db
      .select({
        id: positions.id,
        title: positions.title,
        workType: positions.workType,
        location: positions.location,
        description: positions.description,
        whatWeDo: positions.whatWeDo,
        yourMission: positions.yourMission,
        yourProfile: positions.yourProfile,
        techStack: positions.techStack,
        whatWeOffer: positions.whatWeOffer,
        createdAt: positions.createdAt,
        department: {
          id: departments.id,
          name: departments.name,
        },
      })
      .from(positions)
      .leftJoin(departments, eq(positions.departmentId, departments.id))
      .where(eq(positions.id, parseInt(id)))
      .limit(1);

    if (result.length === 0) {
      return reply.code(404).send({ error: 'Position not found' });
    }

    return result[0];
  });

  // Create position (admin)
  fastify.post('/admin/positions', async (request, reply) => {
    try {
      const data = positionSchema.parse(request.body);
      
      const result = await db
        .insert(positions)
        .values({
          ...data,
          updatedAt: new Date(),
        })
        .returning();

      return result[0];
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.code(400).send({ error: error.errors });
      }
      throw error;
    }
  });

  // Update position (admin)
  fastify.put('/admin/positions/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    
    try {
      const data = positionSchema.partial().parse(request.body);
      
      const result = await db
        .update(positions)
        .set({
          ...data,
          updatedAt: new Date(),
        })
        .where(eq(positions.id, parseInt(id)))
        .returning();

      if (result.length === 0) {
        return reply.code(404).send({ error: 'Position not found' });
      }

      return result[0];
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.code(400).send({ error: error.errors });
      }
      throw error;
    }
  });

  // Delete position (admin)
  fastify.delete('/admin/positions/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    
    const result = await db
      .delete(positions)
      .where(eq(positions.id, parseInt(id)))
      .returning();

    if (result.length === 0) {
      return reply.code(404).send({ error: 'Position not found' });
    }

    return { success: true };
  });
}

