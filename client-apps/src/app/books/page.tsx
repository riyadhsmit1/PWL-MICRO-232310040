"use client";

import { useEffect, useState } from "react";
import AuthGuard from "@/components/auth/AuthGuard";
import {
  GET_ALL_BOOK,
  DELETE_BOOK,
  Book,
} from "@/components/apis/BookServices";

export default function BookPage() {
const [books, setBooks] =
  useState<Book[]>([]);

const [loading, setLoading] =
  useState(true);

const [userName, setUserName] =
  useState("User");

useEffect(() => {

  try {

    const user =
      localStorage.getItem("user");

    if (user) {

      const parsed =
        JSON.parse(user);

      setUserName(
        parsed?.name || "User"
      );

    }

  } catch (error) {

    console.error(
      "LocalStorage error:",
      error
    );

    localStorage.removeItem(
      "user"
    );

    localStorage.removeItem(
      "accessToken"
    );

  }

  fetchBooks();

}, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);

      const result = await GET_ALL_BOOK();

      if (result.success) {
        setBooks(result.data.data);
      } else {
        setBooks([]);
      }
    } catch (error) {
      console.error("Error fetch books:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmDelete = confirm(
      "Yakin ingin menghapus buku ini?"
    );

    if (!confirmDelete) return;

    try {
      const result = await DELETE_BOOK(id);

      if (result.success) {
        fetchBooks();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");

    window.location.href = "/sign-in";
  };

  if (loading) {
    return (
      <AuthGuard>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-14 h-14 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

            <p className="mt-4 text-slate-500">
              Loading books...
            </p>
          </div>
        </div>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <main className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6">
            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold text-slate-800">
                  📚 BookHub
                </h1>

                <p className="text-slate-500 mt-1">
                  Welcome back, {userName} 👋
                </p>
              </div>

              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-medium"
              >
                Logout
              </button>
            </div>

            {/* ACTION */}
            <div className="flex gap-3 mb-6">
              <a href="/books/create">
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-medium">
                  + Add Book
                </button>
              </a>

              <button
                onClick={fetchBooks}
                className="bg-slate-200 hover:bg-slate-300 px-5 py-3 rounded-xl font-medium"
              >
                Refresh
              </button>
            </div>

            {/* TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4">No</th>
                    <th className="text-left p-4">Title</th>
                    <th className="text-left p-4">Author</th>
                    <th className="text-left p-4">Status</th>
                    <th className="text-left p-4">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {books.map((book, index) => (
                    <tr
                      key={book.id}
                      className="border-b hover:bg-slate-50"
                    >
                      <td className="p-4">
                        {index + 1}
                      </td>

                      <td className="p-4 font-medium">
                        {book.title}
                      </td>

                      <td className="p-4">
                        {book.author}
                      </td>

                      <td className="p-4">
                        <span
                          className={
                            book.is_free
                              ? "bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm"
                              : "bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm"
                          }
                        >
                          {book.is_free ? "Free" : "Paid"}
                        </span>
                      </td>

                      <td className="p-4">
                        <div className="flex gap-2">
                          <a
                            href={`/books/edit/${book.id}`}
                          >
                            <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg">
                              Edit
                            </button>
                          </a>

                          <button
                            onClick={() => {
                              if (book.id) {
                                handleDelete(book.id);
                              }
                            }}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {books.length === 0 && (
                <div className="text-center py-10 text-slate-500">
                  Belum ada buku
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </AuthGuard>
  );
}