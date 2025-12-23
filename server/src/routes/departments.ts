import { FastifyInstance } from 'fastify';
import { db } from '../db/index.js';
import { departments } from '../db/schema.js';

export async function departmentRoutes(fastify: FastifyInstance) {
  // Get all departments
  fastify.get('/departments', async (request, reply) => {
    const result = await db.select().from(departments);
    return result;
  });
}

