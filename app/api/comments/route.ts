import { comments } from "@/lib/schema";
import { db } from "@/lib/drizzle";
import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";



export const GET = async () => {
  const data = await db.select().from(comments);
  return Response.json(data);
};

export const POST = async (req: Request) => {
  const body = await req.json();

  const inserted = await db
    .insert(comments)
    .values({
      post_id: body.post_id,   // ex: 1
      content: body.content,   // ex: "Super article !"
    });

  return Response.json(inserted);
};

