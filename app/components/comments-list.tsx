"use client"

import { Comment } from '@/store/types/commnet';
import React from 'react'
import { useGetCommentsQuery } from '@/store/api/comments';
export default function CommentsList() {
  const { data: comments, isLoading, isError } = useGetCommentsQuery({});
  if (isLoading) {
    return <div>Loading...</div>
  }
  if (isError) {
    return <div>Error</div>
  }
  return (
    <div>
      {comments?.map((comment: Comment) => (
        <div key={comment.id}>{comment.body}</div>
      ))}
    </div>
  )
}