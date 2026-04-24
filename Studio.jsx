import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Studio() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Studio login:", { email, password });
  };

  return (
    <div className="min-h-screen bg-[#111112] px-6 py-16 text-white">
      <div className="mx-auto max-w-md rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.28em] text-[#d2ff00]">
          Studio Access
        </p>

        <h1 className="mt-4 text-4xl font-black uppercase leading-none tracking-tight">
          Studio Login
        </h1>

        <p className="mt-4 text-sm leading-7 text-white/65">
          Login to manage bookings, schedules, uploads, and client delivery.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm text-white/70">Email</label>
            <input
              type="email"
              placeholder="Enter studio email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-[#1a1a1c] px-4 py-3 text-white outline-none focus:border-[#d2ff00]"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/70">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-[#1a1a1c] px-4 py-3 text-white outline-none focus:border-[#d2ff00]"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#d2ff00] px-6 py-3 text-sm font-black uppercase tracking-[0.2em] text-[#111112] transition hover:scale-[1.02]"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-white/60">
            Don’t have a studio account?
          </p>

          <Link
            to="/studio-signup"
            className="mt-3 inline-block rounded-full border border-white/15 px-6 py-3 text-sm font-black uppercase tracking-[0.2em] text-white transition hover:border-[#d2ff00] hover:text-[#d2ff00]"
          >
            Create Studio Account
          </Link>
        </div>
      </div>
    </div>
  );
}