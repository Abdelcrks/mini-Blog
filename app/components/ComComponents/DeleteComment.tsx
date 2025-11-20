
import { useState } from "react";


interface DeleteCommentProps {
commentId : number;
onDeleted: (id:number) => void
}

export const DeleteComment = ({commentId, onDeleted}: DeleteCommentProps) => {

    const handleDeleted = async (commentId:number) => {
        const response = await fetch(`http://localhost:3000/api/comments/${commentId}`, {
            method: "DELETE"
        })
    
        onDeleted(commentId)
    }

    return(
        <button 
        className="bg-red-500 text-white px-4 py-2 mt-2 cursor-pointer"
        onClick={()=>handleDeleted(commentId)}
        >Supprimer ce commentaire
        </button>
    )
}