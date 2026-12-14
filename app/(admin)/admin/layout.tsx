import type { Metadata } from "next";

// The admin area must never be indexed or cached by search engines.
export const metadata: Metadata = {
  title: "Admin | R&R Digital Solutions",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-background-custom text-on-background font-body">
      {children}
    </div>
  );
}
