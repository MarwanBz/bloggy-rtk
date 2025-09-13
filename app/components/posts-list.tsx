"use client";

import { useCreatePostMutation, useGetPostsQuery } from "@/store/api/posts";
export const PostsList = () => {
  const {
    data: posts,
    isLoading: isLoadingPosts,
    isError,
  } = useGetPostsQuery({ _limit: 8, _offset: 0 });

  const [createPost, { isLoading: isLoadingCreatePost }] =
    useCreatePostMutation();
  if (isLoadingPosts) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading posts...</span>
      </div>
    );
  }

  const handleCreatePost = async () => {
    await createPost({ title: "New Post", body: "New Post Body" });
  };
  return (
    <div>
      <div className="flex flex-col gap-2 p-4 border border-gray-200 rounded-md shadow-sm mb-4 bg-white">
        <h3 className="text-lg font-semibold text-gray-800">Create New Post</h3>
        <input
          type="text"
          placeholder="Title"
          className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Body"
          rows={4}
          className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
        ></textarea>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-200 ease-in-out"
          onClick={handleCreatePost}
          disabled={isLoadingCreatePost}
        >
          Create Post
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts?.map((post: any) => (
          <div
            key={post.id}
            className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
              {post.title}
            </h2>
            <p className="text-gray-600 line-clamp-3">{post.body}</p>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-sm text-gray-500">Post ID: {post.id}</span>
              <span className="text-sm text-blue-600 font-medium">
                Read more →
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
