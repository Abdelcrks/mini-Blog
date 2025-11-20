"use client"
import { useParams } from "next/navigation"
import { useState, FormEvent } from "react"

interface ModifyPostProps {
    postId: number;
    initialTitle: string;
    initialContent: string;
    
}

export const ModifyPost = ({ postId, initialTitle,initialContent  }: ModifyPostProps) => {
    const [isOpen, setIsOpen] = useState(false)
    const params = useParams()
    //  const postId = Number(params.post)
    const [contenu, setContenu] = useState({
       title: initialTitle,
       content: initialContent
    })
    // console.log(contenu)


    const toggleInput = () => {
        setIsOpen((prev) => !prev)
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        try {
            const response = await fetch(`http://localhost:3000/api/posts/${postId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(contenu)

            })
            const data = await response.json()
            console.log("post modifié", data)

            setIsOpen(false)
        } catch (error) {
            console.error("erreur", error)
        }


    }
    return (
        <div>
            <button className="bg-blue-500 text-white px-4 py-2 mt-2 cursor-pointer " onClick={toggleInput}>{isOpen ? "Annuler" : "Modifier le post"}</button>
            {isOpen && ( // si isOpen est vrai 
                <form action="" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Modifie ton titre"
                        value={contenu.title}
                        onChange={(e) => setContenu({...contenu, title:e.target.value})}
                        className="border  bg-white text-black p-2 mt-4 block">
                    </input>
                    <input
                        type="text"
                        placeholder="Modifie ton contenu"
                        value={contenu.content}
                        onChange={(e) => setContenu({...contenu, content:e.target.value})}
                        className="border p-2"
                    />
                    <button className="bg-blue-500 text-white px-4 py-2 mt-2 cursor-pointer" type="submit">Envoyer</button>
                </form>
            )}
        </div>
    )
}