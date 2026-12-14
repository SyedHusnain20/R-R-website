"use client";

import { useState, useTransition } from "react";
import { unstable_rethrow } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { login } from "@/app/(admin)/admin/actions";
import { loginSchema, type LoginValues } from "@/lib/auth/schema";

const inputClass =
  "w-full bg-surface-container-lowest border border-outline-variant rounded-sm px-4 py-3 text-base text-on-surface focus:border-primary focus:outline-none focus-visible:ring-1 focus-visible:ring-primary";
const labelClass = "block font-mono-custom text-xs uppercase tracking-widest text-on-surface-variant mb-2";

export default function LoginForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [pending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = handleSubmit((values) => {
    setServerError(null);
    startTransition(async () => {
      try {
        const result = await login(values);
        if (result?.error) setServerError(result.error);
      } catch (error) {
        unstable_rethrow(error); // let Next.js handle the redirect
        setServerError("Could not reach the server. Check your connection and try again.");
      }
    });
  });

  return (
    // method="post" keeps the password out of the URL if submitted before JavaScript loads.
    <form method="post" onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div>
        <label htmlFor="email" className={labelClass}>Email</label>
        <input
          id="email"
          type="email"
          autoComplete="username"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClass}
          {...register("email")}
        />
        {errors.email && <p id="email-error" className="text-secondary text-xs mt-2">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="password" className={labelClass}>Password</label>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
            className={`${inputClass} pr-12`}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-0 top-0 bottom-0 px-4 text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
          </button>
        </div>
        {errors.password && <p id="password-error" className="text-secondary text-xs mt-2">{errors.password.message}</p>}
      </div>

      <p role="alert" className="text-secondary text-sm empty:hidden">{serverError}</p>

      <button
        type="submit"
        disabled={pending}
        className="bg-primary text-on-primary px-6 py-3.5 rounded-sm font-mono-custom text-xs uppercase tracking-widest font-semibold hover:brightness-110 transition-all disabled:opacity-60 disabled:cursor-wait cursor-pointer"
      >
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
