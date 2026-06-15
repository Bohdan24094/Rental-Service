import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();
  const jwt = cookieStore.get("jwt");

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/users/user/liked-media-ids`,
    {
      method: "GET",
      headers: {
        accept: "*/*",
        Authorization: `Bearer ${jwt?.value}`,
      },
    },
  );

  if (!res.ok) return new NextResponse(res.statusText, { status: res.status });

  const data = await res.json();
  return NextResponse.json(data);
}
