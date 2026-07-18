"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "./icons";

export default function AdminLogin() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
    });
    const result = await response.json();
    if (!response.ok) {
      setError(result.error || "Unable to sign in.");
      setLoading(false);
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="admin-page">
      <Link href="/" className="admin-page-back"><ArrowLeft size={17}/> Back to portfolio</Link>
      <div className="admin-login">
        <Link href="/" className="brand"><span className="brand-mark">RA</span><span className="brand-copy"><b>Roggers Anguzu</b><small>Portfolio control room</small></span></Link>
        <h1>Welcome back.</h1><p>Sign in to update your profile, publish work, and manage project imagery.</p>
        <form className="admin-form" onSubmit={submit}>
          {error && <div className="admin-error" role="alert">{error}</div>}
          <div className="field"><label htmlFor="email">Admin email</label><input id="email" name="email" type="email" autoComplete="username" required /></div>
          <div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required /></div>
          <button className="button admin-submit" disabled={loading}>{loading ? "Signing in…" : <>Enter dashboard <ArrowRight size={18}/></>}</button>
        </form>
      </div>
    </main>
  );
}
