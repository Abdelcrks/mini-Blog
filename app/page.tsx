import Image from "next/image";
import { AllPosts } from "./components/PostComponents/AllPosts";
import { CreateComments } from "./components/ComComponents/CreateComments"
import { CreatePost } from "./components/PostComponents/CreatePost";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50  dark:bg-black">
      <AllPosts></AllPosts>
      <CreatePost></CreatePost>
    </div>
  );
}
