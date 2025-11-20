"use client"
import { CreateComments } from "@/app/components/ComComponents/CreateComments"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { ModifyComments } from "@/app/components/ComComponents/ModifyComments"
import { DeleteComment } from "./DeleteComment"


interface commentsProps {
    id:number;
    post_id : number;
    content : string;
}


export const GetPosts = () => {
    const router = useParams<{ post:string}>()
    console.log(Number(router.post))
    const postId = Number(router.post)
    const [comments, setComments] = useState<commentsProps[]>([])
    
    useEffect(() => {
        fetch(`http://localhost:3000/api/comments`)
        .then((res) => res.json())
        .then((data) => setComments(data))
    }, [])
    console.log("postId =", postId);
    console.log("comments =", comments);
  
    const commentsFiltered = comments.filter((com)=> com.post_id == postId)

    const handleDeleted = (commentId:number) => {
        setComments((prev) => prev.filter((com) => com.id !== commentId))
    }

    return(
        <div className="mt-20">
            <Link href={"/"} className="bg-amber-300 hover:bg-amber-500 cursor-pointer font-bold rounded">Voir tout les posts</Link>
            <div className="mt-4 bg-amber-900 text-white">
                {commentsFiltered.length === 0 ? (
                    <p>Aucun commentaire pour ce post</p>
                ) : (
                    commentsFiltered.map((com) => (
                        <div className="p-4 m-4"key={com.id}>
                            {com.content} 
                            <ModifyComments commentId={com.id} initialContent={com.content}/>
                            <DeleteComment commentId={com.id} onDeleted={handleDeleted}/>
                        </div>
                        
                    ))
                    
                )}
                
            </div>
            
            <CreateComments/>
        </div>
    )
}
