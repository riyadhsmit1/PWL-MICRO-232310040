"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUpPage() {

  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] =
    useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      const response = await fetch(
        "http://localhost:8080/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify(form)
        }
      );

      const result =
        await response.json();

      if (result.success) {

        alert(
          "Register berhasil"
        );

        router.push(
          "/sign-in"
        );

      } else {

        alert(
          result.message
        );

      }

    } catch (error) {

      console.error(error);

      alert(
        "Register gagal"
      );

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
            Create your account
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
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Riyadh"
              onChange={handleChange}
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
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              onChange={handleChange}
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
              name="password"
              placeholder="••••••••"
              onChange={handleChange}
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
              bg-emerald-600
              text-white
              font-semibold
              hover:bg-emerald-700
              transition
            "
          >
            {
              loading
                ? "Creating Account..."
                : "Create Account"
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

          Already have an account?

          <a
            href="/sign-in"
            className="
              ml-2
              text-indigo-600
              font-semibold
            "
          >
            Sign In
          </a>

        </div>

      </div>

    </main>

  );

}