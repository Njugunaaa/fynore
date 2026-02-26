"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Check } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-background-secondary">
      {/* Header
      <header className="border-b border-border-dark">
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
            <Link href="/register" className="btn-gold text-sm py-2 px-6">
              Sign Up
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

      {/* Official Website Notice */}
      <div className="text-center py-3 border-b border-border-dark">
        <p className="text-text-secondary text-sm">
          <Check className="w-4 h-4 inline-block mr-1 text-accent-gold" />
          Official website:{" "}
          <span className="text-accent-gold">https://</span>
          <span className="text-white">www.fynor.com</span>
        </p>
      </div>

      {/* Main Content */}
      <main className="py-16">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Login Form */}
            <div className="max-w-md">
              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-10">
                Welcome to FYNOR!
              </h1>

              <div className="space-y-6">
                {/* Email/Phone Input */}
                <div>
                  <label className="block text-text-secondary text-sm mb-2">
                    Email / Phone Number
                  </label>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-dark"
                    placeholder=""
                  />
                </div>

                {/* Password Input */}
                <div>
                  <label className="block text-text-secondary text-sm mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="input-dark pr-10"
                      placeholder=""
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors"
                    >
                      {showPassword ? (
                        <Eye className="w-5 h-5" />
                      ) : (
                        <EyeOff className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Login Button */}
                <button
                  type="button"
                  disabled={!email || !password}
                  className={`w-full py-3 rounded-lg font-medium transition-all ${
                    email && password
                      ? "btn-gold"
                      : "bg-background-card text-text-muted cursor-not-allowed"
                  }`}
                >
                  Log in
                </button>

                {/* Links */}
                <div className="space-y-2">
                  <Link
                    href="/forgot-password"
                    className="block text-accent-gold text-sm hover:text-accent-gold-light transition-colors"
                  >
                    Forgot Password?
                  </Link>
                  <p className="text-text-secondary text-sm">
                    No account?{" "}
                    <Link
                      href="/register"
                      className="text-accent-gold hover:text-accent-gold-light transition-colors"
                    >
                      Sign Up
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="hidden lg:flex flex-col items-center justify-center">
              {/* Phone Mockup */}
              <div className="relative">
                <div className="w-48 bg-background-card rounded-3xl p-3 border border-border-dark transform rotate-6 absolute -right-20 top-0">
                  <div className="bg-background-secondary rounded-2xl aspect-[9/16]" />
                </div>

                {/* QR Code */}
                <div className="relative z-10 bg-white rounded-xl p-4">
                  <div className="w-32 h-32">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      {/* QR Code Pattern */}
                      <rect x="0" y="0" width="30" height="30" fill="black" />
                      <rect x="5" y="5" width="20" height="20" fill="white" />
                      <rect x="10" y="10" width="10" height="10" fill="black" />

                      <rect x="70" y="0" width="30" height="30" fill="black" />
                      <rect x="75" y="5" width="20" height="20" fill="white" />
                      <rect x="80" y="10" width="10" height="10" fill="black" />

                      <rect x="0" y="70" width="30" height="30" fill="black" />
                      <rect x="5" y="75" width="20" height="20" fill="white" />
                      <rect x="10" y="80" width="10" height="10" fill="black" />

                      {/* Random pattern */}
                      <rect x="35" y="5" width="5" height="5" fill="black" />
                      <rect x="45" y="5" width="5" height="5" fill="black" />
                      <rect x="55" y="5" width="5" height="5" fill="black" />
                      <rect x="35" y="15" width="5" height="5" fill="black" />
                      <rect x="50" y="15" width="5" height="5" fill="black" />
                      <rect x="35" y="25" width="5" height="5" fill="black" />
                      <rect x="45" y="25" width="5" height="5" fill="black" />
                      <rect x="60" y="25" width="5" height="5" fill="black" />

                      <rect x="5" y="35" width="5" height="5" fill="black" />
                      <rect x="15" y="35" width="5" height="5" fill="black" />
                      <rect x="25" y="35" width="5" height="5" fill="black" />
                      <rect x="5" y="45" width="5" height="5" fill="black" />
                      <rect x="20" y="45" width="5" height="5" fill="black" />
                      <rect x="5" y="55" width="5" height="5" fill="black" />
                      <rect x="15" y="55" width="5" height="5" fill="black" />

                      <rect x="35" y="35" width="30" height="30" fill="black" />
                      <rect x="40" y="40" width="20" height="20" fill="white" />
                      <rect x="45" y="45" width="10" height="10" fill="black" />

                      <rect x="75" y="35" width="5" height="5" fill="black" />
                      <rect x="85" y="35" width="5" height="5" fill="black" />
                      <rect x="70" y="45" width="5" height="5" fill="black" />
                      <rect x="85" y="45" width="5" height="5" fill="black" />
                      <rect x="75" y="55" width="5" height="5" fill="black" />

                      <rect x="35" y="75" width="5" height="5" fill="black" />
                      <rect x="45" y="70" width="5" height="5" fill="black" />
                      <rect x="55" y="75" width="5" height="5" fill="black" />
                      <rect x="40" y="85" width="5" height="5" fill="black" />
                      <rect x="50" y="85" width="5" height="5" fill="black" />

                      <rect x="70" y="70" width="10" height="10" fill="black" />
                      <rect x="85" y="70" width="10" height="10" fill="black" />
                      <rect x="70" y="85" width="10" height="10" fill="black" />
                      <rect x="85" y="85" width="5" height="5" fill="black" />
                    </svg>
                  </div>
                </div>
              </div>

              <p className="text-text-secondary text-sm mt-8">Log in with QR code</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
