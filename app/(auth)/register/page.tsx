"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, ChevronDown } from "lucide-react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showInviteCode, setShowInviteCode] = useState(false);

  const canSubmit = email && password && agreeTerms;

  return (
    <div className="min-h-screen bg-[#050506] flex flex-col">
      {/* Header
      <header className="border-b border-border-dark bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2z"
                fill="#c9a962"
              />
              <path
                d="M10 12h12l-2 8H12l-2-8z"
                fill="#000"
              />
            </svg>
            <span className="text-xl font-bold text-white">FYNOR</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link href="/login" className="text-text-secondary hover:text-white transition-colors">
              Log In
            </Link>
            <button type="button" className="text-text-secondary hover:text-white transition-colors">
              Download
            </button>
            <button type="button" className="p-2 text-text-secondary hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </button>
            <button type="button" className="text-sm text-text-secondary hover:text-white transition-colors">
              English
            </button>
          </div>
        </div>
      </header> */}

      {/* Main Content */}
      <main className="flex-1 flex">
        {/* Left Side - Promo */}
        <div className="hidden lg:flex flex-col justify-center items-start w-2/5 bg-gradient-to-b from-background-secondary to-[#050506] px-12 py-16 relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-4xl xl:text-5xl font-bold text-white leading-tight">
              Welcome to FYNOR
            </h1>
            <h2 className="text-4xl xl:text-5xl font-bold text-white leading-tight mt-2">
              Sign up today and earn
            </h2>
            <h2 className="text-4xl xl:text-5xl font-bold text-white leading-tight mt-2">
              81 USDT!
            </h2>
            <p className="text-accent-gold italic text-xl mt-6">Trade with us now</p>
          </div>

          {/* 3D Box Illustration */}
          <div className="mt-12 relative">
            <div className="w-64 h-48 relative">
              {/* Safe/Box SVG */}
              <svg viewBox="0 0 200 150" className="w-full h-full" fill="none">
                {/* Box body */}
                <rect x="30" y="40" width="140" height="100" rx="10" fill="#1a3a5c" stroke="#3d6a8e" strokeWidth="3" />

                {/* Striped warning tape */}
                <rect x="30" y="120" width="140" height="20" fill="url(#stripe)" />

                {/* Inner panel */}
                <rect x="45" y="55" width="110" height="50" rx="5" fill="#0d2a42" stroke="#3d6a8e" strokeWidth="2" />

                {/* Coin symbol */}
                <circle cx="100" cy="35" r="20" fill="#9333ea" />
                <text x="100" y="42" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">T</text>

                {/* Green dots */}
                <circle cx="25" cy="90" r="8" fill="#22c55e" />
                <circle cx="175" cy="110" r="6" fill="#22c55e" />

                <defs>
                  <pattern id="stripe" patternUnits="userSpaceOnUse" width="20" height="20" patternTransform="rotate(45)">
                    <rect width="10" height="20" fill="#ffd700" />
                    <rect x="10" width="10" height="20" fill="#1a1a1a" />
                  </pattern>
                </defs>
              </svg>
            </div>
          </div>

          {/* Blue Wave */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-r from-blue-600 to-blue-400 opacity-60" />
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 flex items-center justify-center px-4 py-16 bg-white">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Create Account</h2>

            {/* Tab */}
            <div className="mb-6">
              <button type="button" className="text-sm font-medium text-gray-900 border-b-2 border-gray-900 pb-2">
                Email address
              </button>
            </div>

            <div className="space-y-5">
              {/* Email Input */}
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-gray-500 focus:outline-none text-gray-900"
                  placeholder="Email address"
                />
              </div>

              {/* Password Input */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-gray-500 focus:outline-none text-gray-900 pr-10"
                  placeholder="Password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? (
                    <Eye className="w-5 h-5" />
                  ) : (
                    <EyeOff className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Invite Code Toggle */}
              <button
                type="button"
                onClick={() => setShowInviteCode(!showInviteCode)}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                Invitation Code(Required)
                <ChevronDown className={`w-4 h-4 transition-transform ${showInviteCode ? "rotate-180" : ""}`} />
              </button>

              {/* Invite Code Input */}
              {showInviteCode && (
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Invitation Code(Required)</label>
                  <input
                    type="text"
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-gray-500 focus:outline-none text-gray-900"
                    placeholder="Invitation Code(Required)"
                  />
                </div>
              )}

              {/* Terms Checkbox */}
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => setAgreeTerms(!agreeTerms)}
                  className={`w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                    agreeTerms ? "bg-accent-gold border-accent-gold" : "border-gray-300"
                  }`}
                >
                  {agreeTerms && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
                <p className="text-sm text-gray-600">
                  I have read and agree to FYNOR&apos;s{" "}
                  <Link href="/terms" className="text-accent-gold hover:text-accent-gold-light">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-accent-gold hover:text-accent-gold-light">
                    Privacy Policy
                  </Link>
                </p>
              </div>

              {/* Sign Up Button */}
              <button
                type="button"
                disabled={!canSubmit}
                className={`w-full py-3 rounded-lg font-medium transition-all ${
                  canSubmit
                    ? "btn-gold"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed"
                }`}
              >
                Sign Up
              </button>

              {/* Login Link */}
              <p className="text-center text-gray-600 text-sm">
                Already registered?{" "}
                <Link href="/login" className="text-accent-gold hover:text-accent-gold-light">
                  Login now
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
