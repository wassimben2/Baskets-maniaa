'use client';

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [key, setKey] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key }),
      });

      if (!res.ok) {
        const message = await res.text();
        setError(message || "Login failed");
        return;
      }

      router.push("/admin");
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Admin Access</h1>
        <p className="mt-1 text-sm text-slate-500">Enter the dashboard key to continue.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Admin key"
            className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none ring-orange-200 focus:border-orange-400 focus:ring-2"
            required
          />
          {error ? <p className="rounded bg-rose-50 p-2 text-sm text-rose-700">{error}</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="h-11 w-full rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-black disabled:opacity-60"
          >
            {loading ? "Checking..." : "Unlock Admin"}
          </button>
        </form>
      </section>
    </main>
  );
}
