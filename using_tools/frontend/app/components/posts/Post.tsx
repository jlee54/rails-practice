'use client'
import { useGetPostQuery } from "../../../lib/features/posts/postsApiSlice";

export function Post({
	postId
}) {

  const { data, error, isSuccess, isLoading } = useGetPostQuery(postId)

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (error && error.originalStatus === 404) {
    return <div>Post could not be found</div>;
  }

  if (isSuccess) {
    return (
		<>
			<h1>{data.title}</h1>
			<p>
				{data.body}
			</p>
		</>
    );
  }
}
