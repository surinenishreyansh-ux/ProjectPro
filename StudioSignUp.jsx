import React, { useState } from "react";

export default function StudioSignup() {
  const [studioName, setStudioName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    console.log("Studio signup:", {
      studioName,
      ownerName,
      email,
      phone,
      password,
    });
  };

  return (
    <div className="min-h-screen bg-[#111112] px-6 py-16 text-white">
      <div className="mx-auto max-w-md rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        
        <p className="text-sm uppercase tracking-[0.28em] text-[#d2ff00]">
          Studio Access
        </p>

        <h1 className="mt-4 text-4xl font-black uppercase leading-none tracking-tight">
          Create Studio Account
        </h1>

        <p className="mt-4 text-sm leading-7 text-white/65">
          Register your studio to manage bookings, upload photos, and deliver to clients.
        </p>

        <form onSubmit={handleSignup} className="mt-8 space-y-5">

          {/* Studio Name */}
          <div>
            <label className="mb-2 block text-sm text-white/70">
              Studio Name
            </label>
            <input
              type="text"
              placeholder="Enter studio name"
              value={studioName}
              onChange={(e) => setStudioName(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-[#1a1a1c] px-4 py-3 text-white outline-none focus:border-[#d2ff00]"
              required
            />
          </div>

          {/* Owner Name */}
          <div>
            <label className="mb-2 block text-sm text-white/70">
              Owner Name
            </label>
            <input
              type="text"
              placeholder="Enter owner name"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-[#1a1a1c] px-4 py-3 text-white outline-none focus:border-[#d2ff00]"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm text-white/70">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter studio email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-[#1a1a1c] px-4 py-3 text-white outline-none focus:border-[#d2ff00]"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm text-white/70">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-[#1a1a1c] px-4 py-3 text-white outline-none focus:border-[#d2ff00]"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm text-white/70">
              Password
            </label>
            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-[#1a1a1c] px-4 py-3 text-white outline-none focus:border-[#d2ff00]"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full rounded-full bg-[#d2ff00] px-6 py-3 text-sm font-black uppercase tracking-[0.2em] text-[#111112] transition hover:scale-[1.02]"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}