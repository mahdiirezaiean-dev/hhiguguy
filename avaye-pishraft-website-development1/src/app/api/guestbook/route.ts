import { db } from "@/db";
import { guestbook } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await db.select().from(guestbook).orderBy(desc(guestbook.createdAt)).limit(12);
    return Response.json({ ok: true, entries: rows });
  } catch {
    return Response.json({ ok: true, entries: [] });
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { name?: unknown; message?: unknown };
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 60) : "";
    const message = typeof body.message === "string" ? body.message.trim().slice(0, 500) : "";
    if (!name || !message) {
      return Response.json({ ok: false, error: "invalid" }, { status: 400 });
    }
    const [entry] = await db.insert(guestbook).values({ name, message }).returning();
    return Response.json({ ok: true, entry });
  } catch {
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }
}
