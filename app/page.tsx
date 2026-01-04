"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")
    setIsLoggedIn(!!token)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold tracking-tight text-balance">Course Management System</h1>
            <p className="text-xl text-muted-foreground text-balance">
              Manage your courses efficiently with our comprehensive platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <Card>
              <CardHeader>
                <CardTitle>Register</CardTitle>
                <CardDescription>Create a new account</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Sign up to access course management features</p>
                <Button asChild className="w-full">
                  <Link href="/register">Get Started</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>Access your account</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Sign in to manage your courses</p>
                <Button asChild variant="secondary" className="w-full">
                  <Link href="/login">Sign In</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Courses</CardTitle>
                <CardDescription>Browse available courses</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">View and manage all courses</p>
                <Button asChild variant={isLoggedIn ? "default" : "outline"} className="w-full" disabled={!isLoggedIn}>
                  <Link href="/courses">View Courses</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 p-6 bg-muted/50 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Features</h2>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <div>
                  <h3 className="font-medium">Secure Authentication</h3>
                  <p className="text-sm text-muted-foreground">JWT-based authentication with bcrypt password hashing</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <div>
                  <h3 className="font-medium">Course Management</h3>
                  <p className="text-sm text-muted-foreground">Full CRUD operations for managing courses</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <div>
                  <h3 className="font-medium">SQLite Database</h3>
                  <p className="text-sm text-muted-foreground">Lightweight and efficient database storage</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <div>
                  <h3 className="font-medium">Modern UI</h3>
                  <p className="text-sm text-muted-foreground">Clean and responsive interface</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
