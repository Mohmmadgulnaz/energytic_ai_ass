import { type NextRequest, NextResponse } from "next/server"
import { initializeDatabase } from "@/lib/db"
import { authenticate } from "@/lib/middleware"

// GET single course by ID
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { authenticated } = await authenticate(request)

    if (!authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const db = await initializeDatabase()

    const course = db.prepare("SELECT * FROM courses WHERE id = ?").get(id)

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 })
    }

    return NextResponse.json({ course })
  } catch (error) {
    console.error("[v0] Fetch course error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// PUT update course
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { authenticated } = await authenticate(request)

    if (!authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const { name, description, instructor } = await request.json()

    // Validation
    if (!name || !description || !instructor) {
      return NextResponse.json({ error: "Name, description, and instructor are required" }, { status: 400 })
    }

    const db = await initializeDatabase()

    // Check if course exists
    const existingCourse = db.prepare("SELECT * FROM courses WHERE id = ?").get(id)

    if (!existingCourse) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 })
    }

    // Update course
    db.prepare(
      "UPDATE courses SET name = ?, description = ?, instructor = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
    ).run(name, description, instructor, id)

    const course = db.prepare("SELECT * FROM courses WHERE id = ?").get(id)

    return NextResponse.json({
      message: "Course updated successfully",
      course,
    })
  } catch (error) {
    console.error("[v0] Update course error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// DELETE course
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { authenticated } = await authenticate(request)

    if (!authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const db = await initializeDatabase()

    // Check if course exists
    const existingCourse = db.prepare("SELECT * FROM courses WHERE id = ?").get(id)

    if (!existingCourse) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 })
    }

    // Delete course
    db.prepare("DELETE FROM courses WHERE id = ?").run(id)

    return NextResponse.json({
      message: "Course deleted successfully",
    })
  } catch (error) {
    console.error("[v0] Delete course error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
