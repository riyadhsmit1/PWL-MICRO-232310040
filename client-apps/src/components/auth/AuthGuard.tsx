"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {

  const router = useRouter();

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const token =
      localStorage.getItem(
        "accessToken"
      );

    if (!token) {

      router.push(
        "/sign-in"
      );

      return;

    }

    setLoading(false);

  }, [router]);

  if (loading) {

    return (

      <div
        className="
          min-h-screen
          flex
          items-center
          justify-center
          bg-slate-50
        "
      >

        <div
          className="
            text-center
          "
        >

          <div
            className="
              w-14
              h-14
              border-4
              border-indigo-500
              border-t-transparent
              rounded-full
              animate-spin
              mx-auto
            "
          />

          <h1
            className="
              mt-6
              text-2xl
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
            Checking authentication...
          </p>

        </div>

      </div>

    );

  }

  return <>{children}</>;

}