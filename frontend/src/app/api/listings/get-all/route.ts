import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/listings?${searchParams.toString()}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  if (!res.ok) {
    return new NextResponse(res.statusText, { status: res.status });
  }
  const data = await res.json();
  return NextResponse.json(data);
}
