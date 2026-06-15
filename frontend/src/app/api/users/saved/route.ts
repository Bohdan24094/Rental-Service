import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  const jwt = (await cookies()).get("jwt");
  const { searchParams } = new URL(request.url);

  const queryParams = new URLSearchParams({
    limit: searchParams.get("limit") || "10",
    offset: searchParams.get("offset") || "0",
  });

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/users/me/liked-media?${queryParams}`,
    {
      method: "GET",
      headers: {
        accept: "*/*",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt?.value}`,
      },
    },
  );

  if (!res.ok) {
    return new Response(res.statusText, { status: res.status });
  }

  const data = await res.json();

  const response = NextResponse.json(data);
  return response;
}
