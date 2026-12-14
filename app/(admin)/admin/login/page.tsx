import Link from "next/link";
import type { Metadata } from "next";
import LoginForm from "@/components/Admin/LoginForm";
import { isSupabaseConfigured } from "@/lib/supabase/public";

export const metadata: Metadata = { title: { absolute: "Admin sign in | R&R Digital Solutions" } };

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-[400px] border border-outline-variant bg-surface-container-low rounded-sm p-7 sm:p-9">
        <h1 className="font-headline text-2xl font-bold uppercase tracking-tight mb-2">Admin sign in</h1>
        <p className="text-on-surface-variant text-sm mb-8">R&amp;R Digital Solutions</p>
        {isSupabaseConfigured() ? (
          <LoginForm />
        ) : (
          <p className="text-secondary text-sm leading-relaxed">
            Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY, then
            restart the server.
          </p>
        )}
        <Link href="/" className="inline-block mt-8 font-mono-custom text-xs text-primary hover:underline">
          Back to the website
        </Link>
      </div>
    </main>
  );
}
