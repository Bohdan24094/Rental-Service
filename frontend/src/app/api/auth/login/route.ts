import { NextResponse } from "next/server";
import { serialize } from "cookie";

export async function POST(request: Request) {
  const { phone, username } = await request.json();
  const res = await fetch(
    `${process.env.BACKEND_API_URL}/auth/VerifyDebug?phone=${phone}&username=${username}`,
    {
      method: "GET",
      cache: "no-store",
    },
  );

  if (!res.ok) {
    return new Response("Auth failed", { status: 401 });
  }

  const { token } = await res.json();

  const cookieSerialized = serialize("jwt", token, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7, // 7 дней
    sameSite: "lax",
    secure: false,
    path: "/",
  });

  const response = NextResponse.json({ success: true });
  response.headers.append("Set-Cookie", cookieSerialized);

  return response;
}
