import type { NextRequest } from "next/server";
import { guardAdminRequest } from "@/lib/supabase/middleware";

export function middleware(request: NextRequest) {
  return guardAdminRequest(request);
}

// Admin only. The public site is never touched.
export const config = {
  matcher: ["/admin/:path*"],
};
