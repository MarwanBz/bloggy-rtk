"use client"

import React,{useEffect} from 'react'

import CommentsList from '../components/comments-list';

export default function CommentsPage() {
  useEffect(() => {
  fetch("https://dummyjson.com/comments")
    .then((res) => res.json())
    .then(console.log);
  }, []);
  return (
    <div>
      CommentsPage
      <hr />
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
          Comments
        </h2>
        <CommentsList />
      </div>
    </div>
  );
}