"use client";
import Loader from "@/components/ui/Loader";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api, ApiError } from "@/lib/api";
export default function AuthForm({ register = false }: { register?: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
    
  //   async function auth(e: FormEvent<HTMLFormElement>) {
  //     e.preventDefault();
  //     setBusy(true);
  //     setError("");
  //     try {
  //       await api(
  //         "/auth/" + (register ? "register" : "login"),
  //         "POST",
  //         Object.fromEntries(new FormData(e.currentTarget)),
  //       );
  //       router.replace("/dashboard");
  //       router.refresh();
  //     } catch (e) {
  //       setError((e as Error).message);
  //     } finally {
  //       setBusy(false);
  //     }
  //   }

  async function auth(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (busy) return;

    setBusy(true);
    setError("");

    try {
      const formData = Object.fromEntries(new FormData(e.currentTarget));

      // Step 1: Authenticate the user.
      await api("/auth/" + (register ? "register" : "login"), "POST", formData);

      // Step 2: Verify the authentication session.
      try {
        await api("/me");
      } catch (e) {
        if (e instanceof ApiError && e.status === 401) {
          throw new Error(
            register
              ? "Account created, but the session could not be established. Please sign in."
              : "Login successful, but the session could not be established. Please check your browser cookie settings.",
          );
        }

        throw new Error(
          "Authentication completed, but session verification failed. Please try signing in again.",
        );
      }

      // Step 3: Navigate only after session verification.
      router.replace("/dashboard");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Loader
        show={busy}
        message={register ? "Creating your gym…" : "Signing in…"}
        img="/gymflow-loader.svg"
        alt="GymFlow"
      />
      <form onSubmit={auth} className="panel w-full max-w-md grid gap-5">
        <h1>{register ? "Create your gym" : "Welcome back"}</h1>
        <p className="muted">
          {register
            ? "Set up your owner account."
            : "Sign in to your GymFlow workspace."}
        </p>
        {error && <div className="error">{error}</div>}
        {register && (
          <label>
            Gym name
            <input name="gym" required />
          </label>
        )}
        <label>
          Email
          <input name="email" type="email" required />
        </label>
        <label>
          Password
          <input name="password" type="password" minLength={8} required />
        </label>
        <button className="primary" disabled={busy}>
          {busy ? "Please wait…" : register ? "Create account" : "Sign in"}
        </button>
        <Link
          href={register ? "/login" : "/register"}
          className="text-[#087b55] text-center"
        >
          {register
            ? "Already registered? Sign in"
            : "New gym? Create an account"}
        </Link>
      </form>
    </>
  );
}
