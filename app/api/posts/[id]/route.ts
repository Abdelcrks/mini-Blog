import { posts, comments } from "@/lib/schema";
import { db } from "@/lib/drizzle";
import { eq } from "drizzle-orm";
import { NextRequest } from "next/server";


export const GET = async (
    _req: NextRequest,
    res:RouteContext <"/api/posts/[id]">
) => {
  try {
    const {id} = await res.params
    console.log(id)
    const data = 
    await db.select()
    .from(posts)
    .where(eq(posts.id, Number(id)))
    return Response.json(data);

  } catch (error) {
    console.log("Erreur get", error)
  }
};




// export const DELETE = async (_req: NextRequest, res:RouteContext<"/api/posts/[id]">) => {
//   const {id} = await res.id
//   await db.delete(posts).where(eq(Number(id))

//   return new Response(null, {status: 204})

// }



// export const DELETE = async (
//   _req: NextRequest,
//   res: RouteContext<"/api/posts/[id]">
// ) => {
//   const { id } = await res.params;
//   // comments : id : number / post_id : posts.id / content : string
//   await db.delete(comments).where(eq(comments.post_id, Number(id)));
//   // comments : id : number / title : string / content : string / ..
//   await db.delete(posts).where(eq(posts.id, Number(id)));
//   return Response.json("remove post");
// };




export const DELETE = async ( 
  req:NextRequest,
  { params }: {params: Promise<{id: string}>}
)=> {
  const {id} = await params
  await db
  .delete(posts)
  .where(eq(posts.id, Number(id)))
  return Response.json({message : "Post supprimé"})
}


export const PUT = async (
  _req: NextRequest,
  res: RouteContext<"/api/posts/[id]">
) => {
  const {id} = await res.params
  const body = await _req.json()
  console.log(body)
  const updated = await 
  db.update(posts)
  .set({
    title: body.title,
    content: body.content})
  .where(eq(posts.id,Number(id)))

  return Response.json(updated);
};



// export const PUT = async (
//   req: NextRequest,
//   { params }: { params: Promise<{ id: string }> }
// ) => {
//   const { id } = await params;
//   const body = await req.json();

//   const updated = await db
//     .update(comments)
//     .set({
//       content: body.content,
//     })
//     .where(eq(comments.id, Number(id)))
//     .returning();

//   return Response.json(updated);
// };


// import { posts } from "@/lib/schema";
// import { db } from "@/lib/drizzle";
// import { eq } from "drizzle-orm";
// import { NextRequest } from "next/server";

// export const GET = async (_req: NextRequest, { params }) => {
//   const { id } = await params;
//   const data = await db
//     .select()
//     .from(posts)
//     .where(eq(posts.id, Number(id)));
//   return Response.json(data);
// };