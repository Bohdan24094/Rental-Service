import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function PATCH(request: Request) {
  const cookieStore = await cookies();
  const jwt = cookieStore.get("jwt");
  const { searchParams } = new URL(request.url);

  const queryParams = new URLSearchParams({
    ListingId: searchParams.get("id") || "",
    CurrentStatus: searchParams.get("status") || "2",
  });

  const body = await request.json();

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/listings/status?${queryParams.toString()}`,
    {
      method: "PATCH",
      headers: {
        accept: "*/*",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt?.value}`,
      },
      body: JSON.stringify(body),
    },
  );

  if (!res.ok) {
    return new Response(res.statusText, { status: res.status });
  }

  const data = await res.json();
  console.log(data);

  const response = NextResponse.json({ success: true });
  return response;
}
