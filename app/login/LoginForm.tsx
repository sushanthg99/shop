"use client";

import { useState, useCallback, useId, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

type Tab = "signin" | "signup";

const INPUT_CLS =
  "w-full h-11 px-4 text-sm border border-zinc-300 rounded-xl bg-white text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition hover:border-zinc-400";

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  ) : (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  );
}

export default function LoginForm() {
  const { login, register, loginAsGuest, isAuthenticated } = useAuth();
  const router = useRouter();

  const [tab, setTab] = useState<Tab>("signin");

  // Sign-in fields
  const siEmailId = useId();
  const siPwdId   = useId();
  const [siEmail, setSiEmail]   = useState("");
  const [siPwd,   setSiPwd]     = useState("");
  const [siShow,  setSiShow]    = useState(false);
  const [siError, setSiError]   = useState("");
  const [siLoading, setSiLoading] = useState(false);

  // Sign-up fields
  const suNameId  = useId();
  const suEmailId = useId();
  const suPwdId   = useId();
  const suCfmId   = useId();
  const [suName,  setSuName]    = useState("");
  const [suEmail, setSuEmail]   = useState("");
  const [suPwd,   setSuPwd]     = useState("");
  const [suCfm,   setSuCfm]     = useState("");
  const [suShow,  setSuShow]    = useState(false);
  const [suError, setSuError]   = useState("");
  const [suLoading, setSuLoading] = useState(false);
  const [suSuccess, setSuSuccess] = useState(false);

  const [guestLoading, setGuestLoading] = useState(false);

  // Redirect once authenticated
  useEffect(() => {
    if (isAuthenticated) router.replace("/");
  }, [isAuthenticated, router]);

  // ── Sign in ──────────────────────────────────────────────────────────────
  const handleSignIn = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setSiError("");
    setSiLoading(true);
    try {
      const result = await login(siEmail, siPwd);
      if (result === "not_found") {
        setSiError("No account found with this email. Create one below.");
      } else if (result === "wrong_password") {
        setSiError("Incorrect password. Please try again.");
      }
      // "ok" → useEffect redirects
    } finally {
      setSiLoading(false);
    }
  }, [siEmail, siPwd, login]);

  // ── Sign up ──────────────────────────────────────────────────────────────
  const handleSignUp = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setSuError("");

    if (suName.trim().length < 2) {
      setSuError("Please enter your full name.");
      return;
    }
    if (suPwd.length < 6) {
      setSuError("Password must be at least 6 characters.");
      return;
    }
    if (suPwd !== suCfm) {
      setSuError("Passwords do not match.");
      return;
    }

    setSuLoading(true);
    try {
      const result = await register(suName, suEmail, suPwd);
      if (result === "already_exists") {
        setSuError("An account with this email already exists. Sign in instead.");
      } else {
        // Show brief success before redirect (useEffect handles it)
        setSuSuccess(true);
      }
    } finally {
      setSuLoading(false);
    }
  }, [suName, suEmail, suPwd, suCfm, register]);

  // ── Guest ────────────────────────────────────────────────────────────────
  const handleGuest = useCallback(async () => {
    setGuestLoading(true);
    await new Promise((r) => setTimeout(r, 300));
    loginAsGuest();
  }, [loginAsGuest]);

  if (isAuthenticated) return null;

  return (
    <div className="space-y-5 animate-fade-up">

      {/* ── Tab switcher ── */}
      <div className="flex bg-zinc-100 rounded-xl p-1 gap-1" role="tablist" aria-label="Authentication options">
        {(["signin", "signup"] as Tab[]).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => { setTab(t); setSiError(""); setSuError(""); setSuSuccess(false); }}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
              tab === t
                ? "bg-white text-violet-700 shadow-sm"
                : "text-zinc-500 hover:text-zinc-700"
            }`}
          >
            {t === "signin" ? "Sign in" : "Create account"}
          </button>
        ))}
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          SIGN IN
      ══════════════════════════════════════════════════════════════════ */}
      {tab === "signin" && (
        <form onSubmit={handleSignIn} noValidate className="space-y-4">
          {siError && (
            <div role="alert" aria-live="assertive" className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
              <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              {siError}
              {siError.includes("Create one") && (
                <button type="button" onClick={() => setTab("signup")} className="ml-auto shrink-0 text-violet-600 font-semibold underline underline-offset-2 text-xs">
                  Sign up
                </button>
              )}
            </div>
          )}

          <div>
            <label htmlFor={siEmailId} className="block text-sm font-medium text-zinc-700 mb-1.5">Email address</label>
            <input id={siEmailId} type="email" autoComplete="email" required value={siEmail}
              onChange={(e) => setSiEmail(e.target.value)} placeholder="you@example.com" className={INPUT_CLS} />
          </div>

          <div>
            <label htmlFor={siPwdId} className="block text-sm font-medium text-zinc-700 mb-1.5">Password</label>
            <div className="relative">
              <input id={siPwdId} type={siShow ? "text" : "password"} autoComplete="current-password"
                required value={siPwd} onChange={(e) => setSiPwd(e.target.value)}
                placeholder="••••••••" className={`${INPUT_CLS} pr-11`} />
              <button type="button" onClick={() => setSiShow((v) => !v)}
                aria-label={siShow ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 transition-colors p-1">
                <EyeIcon open={siShow} />
              </button>
            </div>
          </div>

          <button type="submit" disabled={siLoading || !siEmail || !siPwd}
            className="w-full h-11 bg-violet-600 text-white font-semibold rounded-xl hover:bg-violet-700 disabled:bg-violet-300 disabled:cursor-not-allowed active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            {siLoading ? (
              <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Signing in…</>
            ) : "Sign in"}
          </button>

          <p className="text-center text-xs text-zinc-400">
            Don&apos;t have an account?{" "}
            <button type="button" onClick={() => setTab("signup")} className="text-violet-600 font-semibold hover:underline">
              Create one
            </button>
          </p>
        </form>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          SIGN UP
      ══════════════════════════════════════════════════════════════════ */}
      {tab === "signup" && (
        <form onSubmit={handleSignUp} noValidate className="space-y-4">
          {suError && (
            <div role="alert" aria-live="assertive" className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
              <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              {suError}
              {suError.includes("Sign in instead") && (
                <button type="button" onClick={() => setTab("signin")} className="ml-auto shrink-0 text-violet-600 font-semibold underline underline-offset-2 text-xs">
                  Sign in
                </button>
              )}
            </div>
          )}

          {suSuccess && (
            <div role="status" className="flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm rounded-xl px-4 py-3">
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Account created! Redirecting…
            </div>
          )}

          <div>
            <label htmlFor={suNameId} className="block text-sm font-medium text-zinc-700 mb-1.5">Full name</label>
            <input id={suNameId} type="text" autoComplete="name" required value={suName}
              onChange={(e) => setSuName(e.target.value)} placeholder="Sushanth Gangadhara" className={INPUT_CLS} />
          </div>

          <div>
            <label htmlFor={suEmailId} className="block text-sm font-medium text-zinc-700 mb-1.5">Email address</label>
            <input id={suEmailId} type="email" autoComplete="email" required value={suEmail}
              onChange={(e) => setSuEmail(e.target.value)} placeholder="you@example.com" className={INPUT_CLS} />
          </div>

          <div>
            <label htmlFor={suPwdId} className="block text-sm font-medium text-zinc-700 mb-1.5">
              Password <span className="text-zinc-400 font-normal">(min 6 characters)</span>
            </label>
            <div className="relative">
              <input id={suPwdId} type={suShow ? "text" : "password"} autoComplete="new-password"
                required value={suPwd} onChange={(e) => setSuPwd(e.target.value)}
                placeholder="••••••••" className={`${INPUT_CLS} pr-11`} />
              <button type="button" onClick={() => setSuShow((v) => !v)}
                aria-label={suShow ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 transition-colors p-1">
                <EyeIcon open={suShow} />
              </button>
            </div>
            {/* Password strength bar */}
            {suPwd.length > 0 && (
              <div className="mt-1.5 flex gap-1">
                {[1, 2, 3].map((lvl) => {
                  const strength = suPwd.length < 6 ? 1 : suPwd.length < 10 ? 2 : 3;
                  return (
                    <div key={lvl} className={`h-1 flex-1 rounded-full transition-colors ${
                      lvl <= strength
                        ? strength === 1 ? "bg-red-400" : strength === 2 ? "bg-amber-400" : "bg-emerald-500"
                        : "bg-zinc-200"
                    }`} />
                  );
                })}
                <span className="text-[10px] text-zinc-400 ml-1 shrink-0">
                  {suPwd.length < 6 ? "Weak" : suPwd.length < 10 ? "Fair" : "Strong"}
                </span>
              </div>
            )}
          </div>

          <div>
            <label htmlFor={suCfmId} className="block text-sm font-medium text-zinc-700 mb-1.5">Confirm password</label>
            <input id={suCfmId} type={suShow ? "text" : "password"} autoComplete="new-password"
              required value={suCfm} onChange={(e) => setSuCfm(e.target.value)}
              placeholder="••••••••"
              className={`${INPUT_CLS} ${suCfm && suCfm !== suPwd ? "border-red-400 focus:ring-red-400" : ""}`} />
            {suCfm && suCfm !== suPwd && (
              <p className="mt-1 text-xs text-red-500">Passwords do not match</p>
            )}
          </div>

          <button type="submit"
            disabled={suLoading || !suName || !suEmail || !suPwd || !suCfm || suSuccess}
            className="w-full h-11 bg-violet-600 text-white font-semibold rounded-xl hover:bg-violet-700 disabled:bg-violet-300 disabled:cursor-not-allowed active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            {suLoading ? (
              <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Creating account…</>
            ) : "Create account"}
          </button>

          <p className="text-center text-xs text-zinc-400">
            Already have an account?{" "}
            <button type="button" onClick={() => setTab("signin")} className="text-violet-600 font-semibold hover:underline">
              Sign in
            </button>
          </p>
        </form>
      )}

      {/* ── Divider ── */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-zinc-200" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-zinc-50 px-3 text-xs text-zinc-400">or</span>
        </div>
      </div>

      {/* ── Guest ── */}
      <button type="button" onClick={handleGuest} disabled={guestLoading}
        className="flex items-center justify-center gap-2 w-full h-11 border border-zinc-300 text-zinc-700 font-semibold rounded-xl hover:bg-zinc-100 hover:border-zinc-400 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98] transition-all text-sm">
        {guestLoading ? (
          <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Setting up guest session…</>
        ) : (
          <><svg className="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>Continue as guest</>
        )}
      </button>

      <p className="text-center text-xs text-zinc-400 leading-relaxed">
        Guests can browse, add to cart, and checkout.
        <br />Sign in to save your order history.
      </p>
    </div>
  );
}
