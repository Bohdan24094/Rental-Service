import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(request: NextRequest) {
  const jwt = await (await cookies()).get("jwt");

  const { searchParams } = new URL(request.url);

  const queryParams = new URLSearchParams({
    ListingId: searchParams.get("listingId") || "",
    CurrentStatus: searchParams.get("status") || "10",
  });

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/listings?${queryParams.toString()}`,
    {
      method: "DELETE",
      headers: {
        accept: "*/*",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt?.value}`,
      },
    },
  );

  if (!res.ok) return new NextResponse(res.statusText, { status: res.status });

  const data = await res.json();
  return NextResponse.json(data);
}
