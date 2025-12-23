import postgres from 'postgres';
import * as dotenv from 'dotenv';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config();

async function setupDatabase() {
  // First, connect to the default 'postgres' database to create our database
  const defaultConnectionString = process.env.DATABASE_URL?.replace(/\/[^/]+$/, '/postgres') || 
    'postgresql://postgres:postgres@localhost:5432/postgres';
  
  console.log('Connecting to PostgreSQL...');
  const adminClient = postgres(defaultConnectionString, { max: 1 });

  try {
    // Extract database name from DATABASE_URL
    const dbUrl = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/jobplatform';
    const dbName = dbUrl.split('/').pop()?.split('?')[0] || 'jobplatform';
    
    console.log(`Creating database '${dbName}' if it doesn't exist...`);
    
    // Check if database exists
    const result = await adminClient`
      SELECT 1 FROM pg_database WHERE datname = ${dbName}
    `;
    
    if (result.length === 0) {
      // Create database
      await adminClient.unsafe(`CREATE DATABASE ${dbName}`);
      console.log(`✓ Database '${dbName}' created successfully!`);
    } else {
      console.log(`✓ Database '${dbName}' already exists.`);
    }

    await adminClient.end();
    
    // Now connect to the new database and run migrations
    console.log('\nConnecting to the new database...');
    const dbClient = postgres(dbUrl, { max: 1 });
    const { drizzle } = await import('drizzle-orm/postgres-js');
    const db = drizzle(dbClient);

    // Run migrations
    console.log('Running migrations...');
    const { migrate } = await import('drizzle-orm/postgres-js/migrator');
    const migrationsFolder = join(__dirname, '../../drizzle');
    
    await migrate(db, { migrationsFolder });
    console.log('✓ Migrations completed successfully!');

    await dbClient.end();
    
    console.log('\n✅ Database setup complete!');
    console.log('\nYou can now:');
    console.log('1. Run "npm run db:seed --workspace=server" to add sample data');
    console.log('2. Run "npm run dev" to start the development servers');
    
  } catch (error: any) {
    console.error('\n❌ Error setting up database:');
    if (error.message?.includes('password authentication')) {
      console.error('Password authentication failed. Please check your .env file.');
      console.error('Make sure DATABASE_URL is set correctly:');
      console.error('DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/jobplatform');
    } else {
      console.error(error.message || error);
    }
    await adminClient.end();
    process.exit(1);
  }
}

setupDatabase();

