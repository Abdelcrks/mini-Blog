"use client"

import Link from "next/link"
import { ModifyPost } from "./ModifyPost";
import { DeletePost } from "./DeletePost";
import { useEffect,useState } from "react";


interface Post {
  id: number;
  title: string;
  content: string;
}

export const AllPosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  // Récupérer les posts au montage
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/posts");
        const data: Post[] = await res.json();
        setPosts(data);
      } catch (error) {
        console.error("Erreur lors du fetch des posts :", error);
      }
    };

    fetchPosts();
  }, []);

  // Callback appelé par DeletePost
  const handleDelete = (postId: number) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };
  
  return (
    <div>
      <h1 className="text-5xl">hello word</h1>
      {posts.map((p) => {
        return (
          <div className="" key={p.id}>
          <Link  href={`/posts/${p.id}`}>
            <div className="mt-4 cursor-pointer border p-2 hover:bg-gray-100">
              <h1 className="text-2xl">{p.title}</h1>
              <p>{p.content}</p>
            </div>
          </Link>
          <ModifyPost postId={p.id} initialTitle={p.title} initialContent={p.content} />
          <DeletePost postId={p.id} onDeleted={handleDelete}/>
          </div>
        )
      })}
      
    </div>

  )
}

// export const AllPosts = () => {
//     const [getPosts, setGetPosts] = useState<getPostProps[]>([])
//     useEffect(() =>{
//         try {
//             fetch("http://localhost:3000/api/posts")
//                 .then((res) => res.json())
//                 .then((data) => setGetPosts(data));
//         } catch (error) {
//             console.log(error, "erreur")
//         }
//         return()
//     },[])
// }

