import CommentsList from "./components/comments-list";
import { Counter } from "./components/counter/Counter";
import type { Metadata } from "next";
import { PostsList } from "./components/posts-list";

export default function IndexPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Redux Toolkit + Next.js + Tailwind CSS
        </h1>
        <div className="space-y-8">
          <Counter />
          <PostsList />
          <hr />
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">Comments</h2>
          <CommentsList />
          </div>
        </div>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Redux Toolkit",
};
