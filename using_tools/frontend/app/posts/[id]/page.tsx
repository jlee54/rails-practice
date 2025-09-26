'use client'
import { usePathname } from 'next/navigation';
import { Post } from "../../components/posts/Post";

export default function PostPage() {
  const postId = usePathname().split('/').pop()

  return (
    <>
      <Post postId={postId} />
    </>
  );
}
