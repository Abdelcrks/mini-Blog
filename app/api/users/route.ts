"use server";
import { users } from "@/lib/schema";
import { db } from "@/lib/drizzle";

export const GET = async () => {
  const data = await db.select().from(users);
  return Response.json(data);
};
