'use client'

import { useGetPostsQuery } from "../../../lib/features/posts/postsApiSlice";

export function Posts() {

  const { data, error, isSuccess, isLoading } = useGetPostsQuery()

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Oops, an error occured</div>;
  }

  if (isSuccess) {
    return (
      <>
        {data.length == 0 && <div>No Posts</div>}
        <ul>
          {data.map(({ title }) => (
            <li>{ title }</li>
          ))}
        </ul>
      </>
    );
  }
}
