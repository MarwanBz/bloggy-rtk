import { Comment, CommentsResponse } from "../types/commnet";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const commentsApiSlice = createApi({
  reducerPath: "comments",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com/",
  }),
  endpoints: (builder) => {
    return {
      getComments: builder.query<any, {}>({
        query: ({}) => `/comments`,
      }),
      createComment: builder.mutation<Comment, Omit<Comment, "id">>({
        query: (comment) => ({
          url: "/comments",
          method: "POST",
          body: comment,
        }),
      }),
    };
  },
});

export const { useGetCommentsQuery, useCreateCommentMutation } = commentsApiSlice;
