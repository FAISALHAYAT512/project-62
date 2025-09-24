"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-700 text-white p-6">
      <h1 className="text-5xl font-extrabold mb-6 text-center drop-shadow-xl">
        🚀 GlobalTech Solutions
      </h1>
      <p className="text-lg max-w-2xl text-center mb-8">
        Empowering businesses worldwide with next-generation Artificial
        Intelligence, Cloud Computing, and Cybersecurity solutions.
      </p>
      <Link
        href="/services"
        className="px-6 py-3 bg-white text-indigo-700 font-semibold rounded-2xl shadow-lg hover:bg-gray-200 transition"
      >
        Explore Our Services ⚡
      </Link>
    </main>
  );
}
