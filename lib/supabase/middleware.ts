import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return response;
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(values, headers) {
        values.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        values.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
      }
    }
  });
  const { data } = await supabase.auth.getClaims();
  const path = request.nextUrl.pathname;
  const protectedPath = path === "/" || path.startsWith("/day") || path.startsWith("/month") || path.startsWith("/settings");
  if (!data?.claims && protectedPath) {
    const target = request.nextUrl.clone(); target.pathname = "/login"; return NextResponse.redirect(target);
  }
  if (data?.claims && (path === "/login" || path === "/signup")) {
    const target = request.nextUrl.clone(); target.pathname = "/"; return NextResponse.redirect(target);
  }
  return response;
}
