import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using a base URL and expected endpoints
export const postsApiSlice = createApi({
  reducerPath: 'postsAPI',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001' }),
  endpoints: (builder) => ({
    getPosts: builder.query<any, void>({
      query: () => `posts`,
    }),
	createPost: builder.mutation<any, any>({
		query: ({ title, body }) => ({
			url: `posts`,
			method: 'POST',
			body: {
				title: title,
				body: body,
			},
		}),
	}),
	getPost: builder.query<any, string>({
		query: (id) => `posts/${id}`,
	}),
  }),
})


export const { 
	useGetPostsQuery,
	useCreatePostMutation,
	useGetPostQuery
} = postsApiSlice