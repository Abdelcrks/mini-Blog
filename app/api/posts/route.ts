import { posts } from "@/lib/schema";
import { db } from "@/lib/drizzle";
import { eq } from "drizzle-orm";

export const GET = async () => {
  const data = await db.select().from(posts)
  return Response.json(data);
};


export const POST = async (req: Request) => {
  const body = await req.json()

  const updated = await db
  .insert(posts)
  .values({
    title: body.title,
    content: body.content
})
  return Response.json(updated)
}




// db.SELECT().from(posts) =  SELECT * from posts
// .where() = where
// eq.(posts.id,1) = 1     ou l'id du post est egal a 1
// eq fonction utilitaire qui veut dire egal 