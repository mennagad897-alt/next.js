"use client"
import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl mb-4">Welcome Back!</h1>
      <button
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        onClick={() => signIn("google", { redirectTo: "/" })}
      >
        Sign in with Google
      </button>
    </div>
  );
}