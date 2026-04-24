import React, { useState } from "react";

export default function ClientSignup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    console.log("Client signup:", { name, email, password });
  };

  return (
    <div className="min-h-screen bg-[#111112] px-6 py-16 text-white">
      <div className="mx-auto max-w-md rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.28em] text-[#d2ff00]">
          Client Access
        </p>

        <h1 className="mt-4 text-4xl font-black uppercase leading-none tracking-tight">
          Create Account
        </h1>

        <p className="mt-4 text-sm leading-7 text-white/65">
          Create your account to book studios and access galleries.
        </p>

        <form onSubmit={handleSignup} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm text-white/70">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-[#1a1a1c] px-4 py-3 text-white outline-none focus:border-[#d2ff00]"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/70">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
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
              placeholder="Create password"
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
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}