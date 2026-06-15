import { serialize } from "cookie";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // const session = request.cookies.get(".AspNetCore.Session")?.value;

  // const res = await fetch(`${process.env.BACKEND_API_URL}/session`, {
  //   method: "GET",
  //   headers: {
  //     "Content-Type": "application/json",
  //     Cookie: `.AspNetCore.Session=${session}`,
  //   },
  // });

  const phone = "0585208295";
  const username = "Bob";

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/auth/VerifyDebug?phone=${phone}&username=${username}`,
    {
      method: "GET",
      cache: "no-store",
      credentials: "include",
    },
  );

  if (!res.ok) return new Response(res.statusText, { status: 401 });
  else {
    const { token } = await res.json();
    const response = NextResponse.next();
    response.cookies.set({
      name: "jwt",
      value: token,
      httpOnly: true, // кука не доступна через JS
      secure: false, // только через HTTP
      path: "/", // доступна во всём приложении
      maxAge: 60 * 60 * 24 * 7, // 7 дней
    });
    return response;
  }

  // Redirect unauthenticated users trying to access protected routes
  // if (!res.ok) {
  //   const auth = new URL("/auth/sign-in", request.url);
  //   return NextResponse.redirect(auth);
  // } else return NextResponse.next();
}

// Apply to specific paths
export const config = {
  matcher: ["/:path*"],
};
