"use client";
import Link from "next/link";
import { clearToken } from "../lib/auth";

export default function Navbar() {
  return (
    <nav className="bg-black text-white px-6 py-4 flex justify-between">
      <span className="text-xl font-bold">PrivateVault</span>
      <div className="space-x-6">
        <Link href="/dashboard/files">Files</Link>
        <Link href="/dashboard/stats">Stats</Link>
        <button
          onClick={() => {
            clearToken();
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
