// For SQLite, we'll use better-sqlite3 in a server environment
// Since this is Next.js, we'll create a simple wrapper
let db: any = null

export async function getDb() {
  if (db) return db

  // In a real environment, you'd use better-sqlite3
  // For this demo, we'll use a mock or in-memory approach
  const Database = (await import("better-sqlite3")).default
  db = new Database("course-management.db")

  return db
}

export async function initializeDatabase() {
  const database = await getDb()

  // Create Users table
  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // Create Courses table
  database.exec(`
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      instructor TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // Create index on email for faster lookups
  database.exec(`
    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)
  `)

  return database
}
