import Database from 'better-sqlite3';
import { existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Ensure db directory exists
const dbDir = join(__dirname, 'db');
if (!existsSync(dbDir)) {
  mkdirSync(dbDir, { recursive: true });
}

const dbPath = join(dbDir, 'love_letters.db');

// Initialize the database
const db = new Database(dbPath);

// Enable foreign keys and WAL mode for better performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

/**
 * Initialize the database without deleting existing letters.
 */
export function initDatabase() {
  try {
    db.exec(`
      CREATE TABLE IF NOT EXISTS letters (
        id TEXT PRIMARY KEY,
        content TEXT NOT NULL,
        recipient_name TEXT,
        scheduled_date TEXT,
        created_at TEXT NOT NULL,
        is_locked INTEGER DEFAULT 0
      );

      CREATE INDEX IF NOT EXISTS idx_letters_id ON letters(id);
      CREATE INDEX IF NOT EXISTS idx_letters_scheduled_date ON letters(scheduled_date);
    `);
    
    console.log('✅ Database initialized successfully');
    console.log(`📁 Database path: ${dbPath}`);
    
    return db;
  } catch (error) {
    console.error('❌ Failed to initialize database:', error.message);
    throw error;
  }
}

/**
 * Get the database instance
 */
export function getDb() {
  return db;
}

export default db;
