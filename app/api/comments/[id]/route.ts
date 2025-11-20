import { db } from "@/lib/drizzle";
import { comments } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { NextRequest } from "next/server";

export const GET = async (
    _req:Request,
    {params} : {params : {id : string} }

) => {
    const {id } = await params
    const data = await db
        .select()
        .from(comments)
        .where(eq(comments.id, Number(id)))
        return Response.json(data)
}


// export const PUT = async (
//   _req: NextRequest,
//   res: RouteContext<"/api/comments/[id]">
// ) => {
//   const {id} = await res.params
//   const body = await _req.json()
//   const updated = await 
//   db.update(comments)
//   .set({
//     content: body.content
//     })
//   .where(eq(comments.id,Number(id)))
//   .returning()

//   return Response.json(updated);
// };


export const PUT = async (
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
  ) => {
    const { id } = await params;
    const body = await req.json();
  
    const updated = await db
      .update(comments)
      .set({
        content: body.content,
      })
      .where(eq(comments.id, Number(id)))
      .returning();
  
    return Response.json(updated);
  };

  
export const DELETE = async ( 
    req:NextRequest,
    { params }: {params: Promise<{id: string}>}
  )=> {
    const {id} = await params
    await db
    .delete(comments)
    .where(eq(comments.id, Number(id)))
    return Response.json({message : "Commentaire supprimé"})
}