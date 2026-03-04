import path from 'path';

import Database from 'better-sqlite3';

export const dbPath = path.resolve(__dirname, 'todos-application.db');

export const db = new Database(dbPath);
