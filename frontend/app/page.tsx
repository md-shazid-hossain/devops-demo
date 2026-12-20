import { Suspense } from "react";
import { connection } from "next/server";

async function BackendStatus() {
  await connection();
  const apiUrl = process.env.API_URL;

  const response = await fetch(`${apiUrl}/api/health`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Backend connection failed");
  }

  const data = await response.json();

  return (
    <>
      <p className="mb-4">Backend: {data.message}</p>

      <p className="text-green-400 mb-4">Database connected: {data.database}</p>

      <p className="mb-4">Total users: {data.users}</p>
    </>
  );
}

export default function Home() {
  return (
    <main
      className="min-h-screen bg-slate-950 text-white
                     flex items-center justify-center p-6"
    >
      <div
        className="bg-slate-900 border border-slate-700
                      rounded-xl p-10 w-full max-w-xl"
      >
        <h1 className="text-3xl font-bold mb-6">DevOps Demo Project</h1>

        <p className="text-green-400 mb-4">Frontend: Next.js is running</p>

        <Suspense
          fallback={<p className="text-slate-400 mb-4">Checking backend...</p>}
        >
          <BackendStatus />
        </Suspense>

        <hr className="border-slate-700 my-6" />

        <p className="text-slate-400">
          Docker | Laravel | Next.js | PostgreSQL | CI/CD
        </p>
      </div>
    </main>
  );
}
