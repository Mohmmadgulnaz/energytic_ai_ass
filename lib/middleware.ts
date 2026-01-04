import type { NextRequest } from "next/server"
import { verifyToken } from "./auth"

export async function authenticate(request: NextRequest) {
  const authHeader = request.headers.get("authorization")

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { authenticated: false, user: null }
  }

  const token = authHeader.substring(7)
  const user = await verifyToken(token)

  if (!user) {
    return { authenticated: false, user: null }
  }

  return { authenticated: true, user }
}
