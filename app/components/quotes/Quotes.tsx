"use client";

import { useGetQuotesQuery } from "@/lib/features/quotes/quotesApiSlice";
import { useState } from "react";

const options = [5, 10, 20, 30];

export const Quotes = () => {
  const [numberOfQuotes, setNumberOfQuotes] = useState(10);
  // Using a query hook automatically fetches data and returns query values
  const { data, isError, isLoading, isSuccess } =
    useGetQuotesQuery(numberOfQuotes);

  if (isError) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h1 className="text-xl font-semibold text-red-800 mb-2">
            Oops! Something went wrong
          </h1>
          <p className="text-red-600">
            Failed to load quotes. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
        <h1 className="text-xl font-semibold text-gray-700">
          Loading inspiring quotes...
        </h1>
        <p className="text-gray-500 mt-2">
          Fetching {numberOfQuotes} quotes for you
        </p>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Inspirational Quotes
          </h2>
          <p className="text-gray-600 mb-6">
            Discover wisdom and inspiration from great minds
          </p>

          {/* Quote Count Selector */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <label
              htmlFor="quote-count"
              className="text-lg font-medium text-gray-700"
            >
              Number of quotes:
            </label>
            <select
              id="quote-count"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm"
              value={numberOfQuotes}
              onChange={(e) => {
                setNumberOfQuotes(Number(e.target.value));
              }}
            >
              {options.map((option) => (
                <option key={option} value={option}>
                  {option} quotes
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quotes Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.quotes.map(({ author, quote, id }) => (
            <div
              key={id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:border-blue-200 group"
            >
              <blockquote className="relative">
                {/* Quote Icon */}
                <div className="text-blue-500 text-4xl mb-4 opacity-20 group-hover:opacity-40 transition-opacity">
                  "
                </div>

                {/* Quote Text */}
                <p className="text-gray-800 text-lg leading-relaxed mb-6 italic">
                  {quote}
                </p>

                {/* Author */}
                <footer className="border-t border-gray-100 pt-4">
                  <cite className="text-gray-600 font-medium not-italic flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                      {author.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-gray-700">{author}</span>
                  </cite>
                </footer>
              </blockquote>
            </div>
          ))}
        </div>

        {/* Footer Stats */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-100">
            <p className="text-gray-600">
              Showing{" "}
              <span className="font-semibold text-blue-600">
                {data.quotes.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-purple-600">
                {data.total}
              </span>{" "}
              available quotes
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
