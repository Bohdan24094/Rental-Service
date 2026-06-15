import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const cookieStore = await cookies();
  const jwt = cookieStore.get("jwt");

  const status = searchParams.get("status") || "0";

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/listings/my?status=${status}`,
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
