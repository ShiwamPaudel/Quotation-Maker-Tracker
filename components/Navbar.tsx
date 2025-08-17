"use client";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          Quotation Maker
        </Link>
        <div className="flex items-center space-x-4">
          {session ? (
            <>
              <Link href="/create" className="hover:underline">
                Create
              </Link>
              <Link href="/tracker" className="hover:underline">
                Tracker
              </Link>
              <span>Hello, {session.user?.name}</span>
              <button
                onClick={() => signOut()}
                className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:underline">
                Login
              </Link>
              <Link href="/register" className="hover:underline">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}