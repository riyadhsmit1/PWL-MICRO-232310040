"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LOGIN } from "@/components/apis/AuthServices";

export default function SignInPage() {

  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleSubmit =
    async (
      e: React.FormEvent
    ) => {

      e.preventDefault();

      try {

        setLoading(true);

        const result =
          await LOGIN(
            email,
            password
          );

        if (result.success) {

          localStorage.setItem(
            "accessToken",
            result.data.token
          );

          localStorage.setItem(
            "user",
            JSON.stringify(
              result.data.user
            )
          );

          router.push(
            "/books"
          );

        } else {

          alert(
            result.message
          );

        }

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    };

  return (

    <main
      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-4
      "
    >

      <div
        className="
          w-full
          max-w-md
          bg-white
          rounded-3xl
          shadow-xl
          border
          border-slate-200
          p-8
        "
      >

        <div className="text-center">

          <h1
            className="
              text-4xl
              font-bold
              text-slate-800
            "
          >
            📚 BookHub
          </h1>

          <p
            className="
              text-slate-500
              mt-2
            "
          >
            Welcome back
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          <div>

            <label
              className="
                text-sm
                font-medium
                text-slate-600
              "
            >
              Email
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              className="
                w-full
                mt-2
                px-4
                py-3
                rounded-xl
                border
                border-slate-300
              "
            />

          </div>

          <div>

            <label
              className="
                text-sm
                font-medium
                text-slate-600
              "
            >
              Password
            </label>

            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              className="
                w-full
                mt-2
                px-4
                py-3
                rounded-xl
                border
                border-slate-300
              "
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              py-3
              rounded-xl
              bg-indigo-600
              text-white
              font-semibold
              hover:bg-indigo-700
              transition
            "
          >
            {
              loading
                ? "Signing In..."
                : "Sign In"
            }
          </button>

        </form>

        <div
          className="
            mt-6
            text-center
            text-sm
            text-slate-500
          "
        >

          Don't have an account?

          <a
            href="/sign-up"
            className="
              ml-2
              text-indigo-600
              font-semibold
            "
          >
            Register
          </a>

        </div>

      </div>

    </main>

  );

}