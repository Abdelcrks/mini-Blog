"use client"

import { useState } from "react";

interface DeletePostProps {
postId : number;
onDeleted: (id:number) => void
}

export const DeletePost = ({postId, onDeleted}: DeletePostProps) => {
    const [post, setPost] = useState()

    const handleDelete = async () => {
        try {
            const response = await fetch(`http://localhost:3000/api/posts/${postId}`, {
                method: "DELETE"
            })
            onDeleted(postId)
            
        } catch (error) {
            console.log(error,"erreur")
        }
    }

    return(
        <button 
        className="bg-red-500 text-white px-4 py-2 mt-2 cursor-pointer"
        onClick={handleDelete}>Supprimer ce post</button>
    )
}