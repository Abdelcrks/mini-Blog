"use client"
import { useParams } from "next/navigation";
import { useState } from "react";




export const CreateComments =  () => {
    const params = useParams()
    const postId = Number(params.post)
    const [newComments, setNewComments] = useState({
        post_id: postId,
        content: ""
    })
    const handleSubmit = async () => {
        const response = await fetch("http://localhost:3000/api/comments", {
            method : "POST",
            headers: {"Content-Type": "application/json" },
            body: JSON.stringify(newComments)
    })
    const data = await response.json()
    console.log(data)
    console.log("test")
    }
    return (
<form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-2">
      <input
        type="text"
        placeholder="Trop cool !"
        value={newComments.content}
        onChange={(e) => setNewComments({ ...newComments, content: e.target.value})}
        className="border p-2"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 mt-2">Nouveau Commentaire</button>
    </form>
    )
}