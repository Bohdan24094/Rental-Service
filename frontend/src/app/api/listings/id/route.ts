import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const queryParams = new URLSearchParams({
    ListingId: searchParams.get("listingId") || "",
    CurrentStatus: searchParams.get("status") || "0",
  });

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/listings/id?${queryParams.toString()}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  if (!res.ok) return new NextResponse(res.statusText, { status: res.status });

  const data = await res.json();
  return NextResponse.json(data);
}
