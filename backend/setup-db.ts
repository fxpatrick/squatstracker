import postgres from 'postgres';
import { readFileSync } from 'fs';
import { join } from 'path';

// Load .env from parent directory
const envPath = join(import.meta.dir, '..', '.env');
const envContent = readFileSync(envPath, 'utf-8');
envContent.split('\n').forEach(line => {
  const [key, ...valueParts] = line.split('=');
  if (key && valueParts.length > 0) {
    process.env[key.trim()] = valueParts.join('=').trim();
  }
});

const sql = postgres({
  host: process.env.POSTGRES_HOST || 'localhost',
  port: parseInt(process.env.POSTGRES_PORT || '5432'),
  database: process.env.POSTGRES_DB || 'squats',
  username: process.env.POSTGRES_USER || 'postgres',
  password: process.env.POSTGRES_PASSWORD || '',
});

async function setupDatabase() {
  try {
    const schemaSQL = readFileSync(join(import.meta.dir, 'schema.sql'), 'utf-8');

    // Split by semicolon and execute each statement
    const statements = schemaSQL
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    for (const statement of statements) {
      await sql.unsafe(statement);
    }

    console.log('✅ Database setup completed successfully!');
    await sql.end();
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    await sql.end();
    process.exit(1);
  }
}

setupDatabase();
