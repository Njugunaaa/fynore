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
            <div className="hidden lg:flex flex-col items-center justify-center gap-4">
  {/* Phone mockup */}
  <div className="relative w-52 h-96 bg-[#0d0d0d] rounded-[3rem] border-[3px] border-[#2a2a2a] shadow-[0_0_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col">
    
    {/* Notch */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#0d0d0d] rounded-b-2xl z-20 flex items-center justify-center gap-1.5">
      <div className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a]" />
      <div className="w-10 h-1.5 rounded-full bg-[#1a1a1a]" />
    </div>

    {/* Screen */}
    <div className="flex-1 bg-[#0f0f10] flex flex-col overflow-hidden">
      
      {/* Status bar */}
      <div className="flex justify-between items-center px-5 pt-8 pb-2">
        <span className="text-white text-[9px] font-medium">9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex gap-[2px] items-end">
            <div className="w-[3px] h-[4px] bg-white rounded-sm" />
            <div className="w-[3px] h-[6px] bg-white rounded-sm" />
            <div className="w-[3px] h-[8px] bg-white rounded-sm" />
            <div className="w-[3px] h-[10px] bg-white/40 rounded-sm" />
          </div>
          <div className="w-5 h-2.5 border border-white/60 rounded-sm relative">
            <div className="absolute left-0.5 top-0.5 bottom-0.5 w-3 bg-white rounded-sm" />
            <div className="absolute -right-[3px] top-1/2 -translate-y-1/2 w-[3px] h-1.5 bg-white/60 rounded-r-sm" />
          </div>
        </div>
      </div>

      {/* App Header */}
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-2">
          {/* FYNOR logo placeholder */}
          <div className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-md flex items-center justify-center">
            <span className="text-black font-black text-[7px]">FY</span>
          </div>
          <span className="text-white font-semibold text-[10px]">FYNOR</span>
        </div>
        <div className="w-5 h-5 rounded-full bg-[#1e1e1e] flex items-center justify-center">
          <div className="w-2 h-2 rounded-full border border-gray-500" />
        </div>
      </div>

      {/* QR Section - main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 gap-3">
        
        {/* Title */}
        <p className="text-yellow-400 font-bold text-[11px] tracking-wide uppercase">Scan to Login</p>

        {/* QR Card */}
        <div className="bg-white rounded-2xl p-3 shadow-lg shadow-yellow-500/20 relative">
          {/* Corner accents */}
          <div className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-yellow-500 rounded-tl-sm" />
          <div className="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-yellow-500 rounded-tr-sm" />
          <div className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-yellow-500 rounded-bl-sm" />
          <div className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-yellow-500 rounded-br-sm" />
          
          <img src="/qr.png" alt="QR Code" className="w-24 h-24 object-contain" />
        </div>

        {/* Pulse ring */}
        <div className="relative flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
          <div className="absolute w-4 h-4 rounded-full border border-yellow-400/40 animate-ping" />
        </div>

        <p className="text-gray-500 text-[9px] text-center leading-relaxed">
          Open FYNOR app and<br />scan this code to log in
        </p>
      </div>

      {/* Bottom nav bar */}
      <div className="flex justify-around items-center px-4 py-3 border-t border-[#1e1e1e]">
        {[
          <path key="home" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />,
          <path key="chart" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />,
          <path key="wallet" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />,
          <path key="user" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />,
        ].map((icon, i) => (
          <div key={i} className={`p-1.5 rounded-lg ${i === 2 ? "bg-yellow-500/10" : ""}`}>
            <svg className={`w-3.5 h-3.5 ${i === 2 ? "text-yellow-400" : "text-gray-600"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {icon}
            </svg>
          </div>
        ))}
      </div>
    </div>

    {/* Home indicator */}
    <div className="bg-[#0d0d0d] flex justify-center py-2">
      <div className="w-20 h-1 bg-[#333] rounded-full" />
    </div>
  </div>

  <p className="text-text-secondary text-xs tracking-wide">Log in with QR code</p>
</div>
          </div>
        </div>
      </main>
    </div>
  );
}
