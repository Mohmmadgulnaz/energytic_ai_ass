import { type NextRequest, NextResponse } from "next/server"
import { initializeDatabase } from "@/lib/db"
import { authenticate } from "@/lib/middleware"

// GET all courses
export async function GET(request: NextRequest) {
  try {
    const { authenticated } = await authenticate(request)

    if (!authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await initializeDatabase()
    const courses = db.prepare("SELECT * FROM courses ORDER BY created_at DESC").all()

    return NextResponse.json({ courses })
  } catch (error) {
    console.error("[v0] Fetch courses error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST create new course
export async function POST(request: NextRequest) {
  try {
    const { authenticated } = await authenticate(request)

    if (!authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { name, description, instructor } = await request.json()

    // Validation
    if (!name || !description || !instructor) {
      return NextResponse.json({ error: "Name, description, and instructor are required" }, { status: 400 })
    }

    const db = await initializeDatabase()

    const result = db
      .prepare("INSERT INTO courses (name, description, instructor) VALUES (?, ?, ?)")
      .run(name, description, instructor)

    const course = db.prepare("SELECT * FROM courses WHERE id = ?").get(result.lastInsertRowid)

    return NextResponse.json(
      {
        message: "Course created successfully",
        course,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Create course error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
