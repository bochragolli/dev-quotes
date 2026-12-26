// Counts each browser once while its visitor cookie is valid.
import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// Reuse the connection across development hot reloads.
const db = globalThis.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalThis.prisma = db;

export async function POST(request) {
  const returning = request.cookies.get("visited")?.value === "1";
  // Increment in SQLite so simultaneous requests cannot overwrite each other.
  const { total } = await db.counter.upsert({
    where: { id: 1 },
    create: { id: 1, total: 1 },
    update: { total: { increment: returning ? 0 : 1 } },
  });

  const response = NextResponse.json({ total });
  if (!returning) {
    response.cookies.set("visited", "1", {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 365 * 86400,
      secure: request.nextUrl.protocol === "https:",
    });
  }
  return response;
}
