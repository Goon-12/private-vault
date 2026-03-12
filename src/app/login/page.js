"use client";

import { setToken } from "../../lib/auth";
import Link from "next/link";

export default function LoginPage() {

  async function handleLogin(e) {
    e.preventDefault();
    const form = new FormData(e.target);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(form),
    });

    if (!res.ok) {
      alert("Invalid credentials");
      return;
    }

    const data = await res.json();
    setToken(data.access_token);
    window.location.href = "/dashboard/files";
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center px-4">

      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

        {/* App title */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            PrivateVault
          </h1>
          <p className="text-gray-600 mt-1 text-sm">
            Secure private cloud storage
          </p>
        </div>

        {/* Login form */}
        <form onSubmit={handleLogin} className="space-y-4">

          <input
            name="username"
            placeholder="Username"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <button
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition duration-200"
          >
            Login
          </button>

        </form>

        {/* Register link */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="text-black font-semibold hover:underline"
          >
            Create one
          </Link>
        </p>

      </div>

    </div>
  );
}