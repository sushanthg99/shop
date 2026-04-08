import type { Metadata } from "next";
import LoginForm from "./LoginForm";
import ImageSlider from "./ImageSlider";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Cartify account or continue as a guest.",
};

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-8rem)] grid lg:grid-cols-2">
      {/* ── Left panel — sliding product images ── */}
      <div className="hidden lg:block relative overflow-hidden">
        <ImageSlider />
      </div>

      {/* ── Right panel — form ── */}
      <div className="flex items-center justify-center px-4 py-12 bg-zinc-50">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <span className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center text-white font-black text-sm" aria-hidden="true">
              C
            </span>
            <span className="text-zinc-900 font-bold text-lg">Cartify</span>
          </div>

          <div className="mb-8 animate-fade-up">
            <h1 className="text-2xl font-extrabold text-zinc-900">Welcome to Cartify</h1>
            <p className="text-zinc-500 mt-1.5 text-sm">
              Sign in, create an account, or continue as a guest
            </p>
          </div>

          <LoginForm />
        </div>
      </div>
    </div>
  );
}
