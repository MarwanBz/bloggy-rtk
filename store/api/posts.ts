import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { Post } from "../types/post";

export const postsApiSlice = createApi({
  reducerPath: "posts",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com/",
  }),
  endpoints: (builder) => {
    return {
        getPosts: builder.query<Post[], {_limit?: number, _offset?: number}>({
        query: ({_limit, _offset})=> `/posts?_limit=${_limit}&_offset=${_offset}` 
        }),
      createPost: builder.mutation<Post, Omit<Post, "id">>(
        {
          query: (post) => ({
            url: "/posts",
            method: "POST",
            body: post,
          }),
        }
      )
    }
  },
  
})

export const { useGetPostsQuery,useCreatePostMutation } = postsApiSlice;