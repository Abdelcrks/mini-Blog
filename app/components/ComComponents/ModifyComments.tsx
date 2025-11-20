"use client"
import { useParams } from "next/navigation"
import { useState, FormEvent} from "react"

interface ModifyCommentsProps {
    commentId: number;
    initialContent: string ;
}

export const ModifyComments = ({commentId, initialContent}: ModifyCommentsProps) => {
    const [isOpen, setIsOpen] = useState(false)
    // const params = useParams()
    // const postId = Number(params.post)
    const [content,setContent] = useState(initialContent)


    const toggleInput = () => {
        setIsOpen((prev) => !prev)
    }

    const handleSubmit = async () => {
        try {
            const response = await fetch(`http://localhost:3000/api/comments/${commentId}`, {
                method : "PUT",
                headers: {"Content-Type": "application/json" },
                body: JSON.stringify({content})
    
            })
            const data = await response.json()
            console.log("commentaire modifié" , data)
            
            setIsOpen(data)
        } catch (error) {
            console.error("erreur", error)
        }


    }
    return(
        <div>
            <button className="bg-blue-500 text-white px-4 py-2 mt-2 cursor-pointer " onClick={toggleInput}>{isOpen ? "Annuler" : "Modifier le commentaire"}</button>
            {isOpen && ( // si isOpen est vrai 
                <form action="" onSubmit={handleSubmit}>
                <input
                type="text"
                placeholder="Modifie ton commentaire"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="border  bg-white text-black p-2 mt-4 block">
                </input>
                <button className="bg-blue-500 text-white px-4 py-2 mt-2 cursor-pointer" type="submit">Envoyer</button>
                </form>
            )}
        </div>
    )
}