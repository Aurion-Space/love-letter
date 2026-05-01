-- Love Letters Database Schema
-- Creates the letters table with all required columns and indexes

-- Create letters table
CREATE TABLE IF NOT EXISTS letters (
    id TEXT PRIMARY KEY,
    content TEXT NOT NULL,
    recipient_name TEXT,
    scheduled_date TEXT,
    created_at TEXT NOT NULL,
    is_locked INTEGER DEFAULT 0
);

-- Index for efficient lookups by letter id
CREATE INDEX IF NOT EXISTS idx_letters_id ON letters(id);

-- Index for efficient lookups by scheduled_date
CREATE INDEX IF NOT EXISTS idx_letters_scheduled_date ON letters(scheduled_date);
