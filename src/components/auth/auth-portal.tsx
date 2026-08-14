"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Chrome, Eye, EyeOff, Loader2, Mail, ShieldCheck, Star } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";

const showcaseImages = [
  "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1622445275576-721325763afe?auto=format&fit=crop&w=1200&q=85"
];

export function AuthPortal({ initialMode = "login" }: { initialMode?: "login" | "signup" }) {
  const { signIn, signUp, googleSignIn, resetPassword } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [message, setMessage] = useState("");
  const [forgotOpen, setForgotOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [pending, startTransition] = useTransition();

  const passwordInvalid = password.length > 0 && password.length < 6;
  const emailInvalid = email.length > 0 && !email.includes("@");

  function afterAuth() {
    router.push(searchParams.get("next") ?? "/account");
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (emailInvalid || passwordInvalid) {
      setMessage("Use a valid email and a password with at least 6 characters.");
      return;
    }

    startTransition(async () => {
      try {
        if (mode === "login") {
          await signIn(email, password);
        } else {
          await signUp(email, password);
        }
        afterAuth();
      } catch {
        setMessage("Authentication failed. Check your details and try again.");
      }
    });
  }

  function googleSubmit() {
    startTransition(async () => {
      try {
        await googleSignIn();
        afterAuth();
      } catch {
        setMessage("Google sign-in could not complete.");
      }
    });
  }

  return (
    <main className="mx-auto grid min-h-[calc(100svh-145px)] max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
      <section className="relative overflow-hidden rounded-md bg-ink text-white dark:bg-night">
        <Image src={showcaseImages[mode === "login" ? 0 : 1]} alt="Jerseysome premium apparel" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
        <div className="relative flex min-h-[560px] flex-col justify-end p-6 sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Jerseysome</p>
          <h1 className="mt-4 max-w-xl font-serif text-5xl font-bold leading-tight">Premium Quality. Unbeatable Prices.</h1>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {["50,000+ satisfied customers", "Direct-to-consumer efficiency", "100% quality guaranteed"].map((item) => (
              <div key={item} className="rounded-md border border-white/15 bg-white/10 p-4 backdrop-blur">
                <ShieldCheck className="h-5 w-5 text-gold" />
                <p className="mt-3 text-sm font-semibold">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-md border border-white/15 bg-white/10 p-4 backdrop-blur">
            <div className="flex gap-1 text-gold" aria-label="5 star review">
              {Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-4 w-4 fill-gold" />)}
            </div>
            <p className="mt-3 text-sm leading-6">"The quality feels premium, the pricing makes sense, and checkout was effortless."</p>
          </div>
        </div>
      </section>

      <section className="self-center rounded-md border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-night sm:p-8">
        <div className="grid grid-cols-2 gap-2 rounded-md bg-paper p-1 dark:bg-obsidian">
          <button className={`min-h-12 rounded-md text-sm font-bold ${mode === "login" ? "bg-white shadow-sm dark:bg-night" : ""}`} onClick={() => setMode("login")} type="button">
            Sign In
          </button>
          <button className={`min-h-12 rounded-md text-sm font-bold ${mode === "signup" ? "bg-white shadow-sm dark:bg-night" : ""}`} onClick={() => setMode("signup")} type="button">
            Sign Up
          </button>
        </div>
        <form className="mt-7 grid gap-5" onSubmit={submit}>
          <FloatingInput label="Email" type="email" value={email} onChange={setEmail} invalid={emailInvalid} />
          <div>
            <div className="relative">
              <FloatingInput label="Password" type={showPassword ? "text" : "password"} value={password} onChange={setPassword} invalid={passwordInvalid} />
              <button className="absolute right-2 top-2 grid h-10 w-10 place-items-center rounded-md" onClick={() => setShowPassword((visible) => !visible)} type="button" aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {passwordInvalid ? <p className="mt-2 text-xs font-semibold text-red-700">Password must be at least 6 characters.</p> : null}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <label className="inline-flex min-h-12 items-center gap-2 font-semibold">
              <input className="h-4 w-4 accent-gold" type="checkbox" />
              Remember me
            </label>
            <button className="min-h-12 font-semibold underline" onClick={() => setForgotOpen(true)} type="button">
              Forgot Password?
            </button>
          </div>
          {message ? <p className="text-sm font-semibold text-red-700" role="alert">{message}</p> : null}
          <Button type="submit" disabled={pending}>
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
            {mode === "login" ? "Sign In" : "Create Account"}
          </Button>
        </form>
        <Button className="mt-3 w-full" variant="ghost" onClick={googleSubmit} disabled={pending}>
          <Chrome className="h-4 w-4" />
          Continue with Google
        </Button>
      </section>

      {forgotOpen ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4" role="dialog" aria-modal="true" aria-label="Reset password">
          <div className="w-full max-w-md rounded-md bg-white p-6 dark:bg-night">
            <h2 className="font-serif text-3xl font-bold">Reset Password</h2>
            <p className="mt-3 text-sm leading-7 text-charcoal dark:text-moon/70">Enter your email above, then send a secure reset link.</p>
            <Button
              className="mt-5 w-full"
              onClick={async () => {
                await resetPassword(email);
                setForgotOpen(false);
                setMessage("Password reset email sent.");
              }}
              disabled={!email || emailInvalid}
            >
              Send Reset Link
            </Button>
            <button className="mt-3 min-h-12 w-full text-sm font-semibold underline" onClick={() => setForgotOpen(false)} type="button">
              Cancel
            </button>
          </div>
        </div>
      ) : null}
    </main>
  );
}

function FloatingInput({
  label,
  type,
  value,
  onChange,
  invalid
}: {
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  invalid: boolean;
}) {
  return (
    <label className="relative block">
      <input
        className={`peer min-h-14 w-full rounded-md border bg-white px-3 pb-2 pt-6 text-sm outline-none transition dark:bg-obsidian ${invalid ? "border-red-600" : "border-black/15 focus:border-gold dark:border-white/15"}`}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder=" "
        required
      />
      <span className="absolute left-3 top-2 text-xs font-bold uppercase tracking-[0.12em] text-charcoal transition peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.12em] dark:text-moon/70">
        {label}
      </span>
    </label>
  );
}
