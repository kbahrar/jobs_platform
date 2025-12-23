import Fastify from 'fastify';
import cors from '@fastify/cors';
import multipart from '@fastify/multipart';
import * as dotenv from 'dotenv';
import { positionRoutes } from './routes/positions.js';
import { applicationRoutes } from './routes/applications.js';
import { departmentRoutes } from './routes/departments.js';

dotenv.config();

const fastify = Fastify({
  logger: true,
});

// Register plugins
await fastify.register(cors, {
  origin: true,
});

await fastify.register(multipart, {
  limits: {
    fileSize: 2 * 1024 * 1024, // 2MB
  },
});

// Register routes
await fastify.register(positionRoutes);
await fastify.register(applicationRoutes);
await fastify.register(departmentRoutes);

// Health check
fastify.get('/health', async () => {
  return { status: 'ok' };
});

const port = parseInt(process.env.PORT || '3002');
const host = '127.0.0.1'; // Use IPv4 explicitly

try {
  await fastify.listen({ port, host });
  console.log(`Server listening on http://${host}:${port}`);
  console.log(`Also accessible at http://localhost:${port}`);
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}

