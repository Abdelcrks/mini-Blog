"use client"
import { useState } from "react";


export const CreatePost = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [newPost, setNewPost] = useState({
    title: "",
    content: ""
  })


  const toggleInput = () => {
    setIsOpen((prev) => !prev)
  }
  const handleSubmit = async () => {
    const response = await fetch("http://localhost:3000/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPost)
    })
    const data = await response.json()
    console.log(data)
    console.log("test")
    setIsOpen(false)
  }
  return (
    <div>
      <div>
        <button className="bg-blue-500 text-white px-4 py-2 mt-2 cursor-pointer " onClick={toggleInput}>{isOpen ? "Annuler" : "Créer un post"}</button>
      </div>
      {isOpen && ( // si isOpen est vrai 
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-2">
          <input
            type="text"
            placeholder="Titre"
            value={newPost.title}
            onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
            className="border p-2"
          />
          <input
            type="text"
            placeholder="Contenu"
            value={newPost.content}
            onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
            className="border p-2"
          />
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 mt-2">
            Créer
          </button>
        </form>
      )}
    </div>
  )
}