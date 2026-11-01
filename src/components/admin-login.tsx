"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import SitePhoto from "./site-photo";
import { ArrowLeft, ArrowRight, Eye, EyeOff } from "./icons";
import ThemeToggle from "./theme-toggle";
export default function AdminLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [visible, setVisible] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "Unable to sign in.");
        setLoading(false);
        return;
      }
      // A full navigation clears cached authenticated server content after the cookie changes.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/admin");
    } catch {
      setError("Unable to connect. Please try again.");
      setLoading(false);
    }
  }
  return (
    <main className="studio-login-page">
      <header className="studio-login-header">
        <Link href="/" className="text-link">
          <ArrowLeft size={16} />
          Back to portfolio
        </Link>
        <ThemeToggle />
      </header>
      <div className="studio-login-layout">
        <aside className="studio-login-story">
          <span className="overline">ERIC AYAMBA / CONTENT STUDIO</span>
          <h1>
            Good work.
            <br />
            <em>A story worth telling.</em>
          </h1>
          <p>
            A private space to keep your community projects, ideas and
            milestones moving forward.
          </p>
          <div className="studio-identity">
            <SitePhoto mediaKey="brand.avatar" width={60} height={60} />
            <span>
              <b>People. Purpose. Possibility.</b>
              <small>Rooted in community. Always growing.</small>
            </span>
          </div>
        </aside>
        <section className="studio-login-card" aria-labelledby="login-title">
          <div className="studio-monogram">
            EA<span>.</span>
          </div>
          <span className="overline">YOUR PRIVATE WORKSPACE</span>
          <h2 id="login-title">Welcome back.</h2>
          <p>Sign in to look after your portfolio.</p>
          <form className="studio-login-form" onSubmit={submit}>
            {error && (
              <div className="admin-error" role="alert">
                {error}
              </div>
            )}
            <label htmlFor="email">Admin email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              placeholder="Your admin email"
            />
            <label htmlFor="password">Password</label>
            <div className="password-control">
              <input
                id="password"
                name="password"
                type={visible ? "text" : "password"}
                autoComplete="current-password"
                required
                placeholder="Your password"
              />
              <button
                type="button"
                aria-label={visible ? "Hide password" : "Show password"}
                aria-pressed={visible}
                onClick={() => setVisible(!visible)}
              >
                {visible ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
            <button className="button admin-submit" disabled={loading}>
              {loading ? (
                "Signing in..."
              ) : (
                <>
                  Enter dashboard
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>
          <p className="studio-login-note">
            Protected access for the portfolio administrator.
          </p>
        </section>
      </div>
      <footer className="studio-login-footer">
        Eric Ayamba · Education, leadership & community
      </footer>
    </main>
  );
}
