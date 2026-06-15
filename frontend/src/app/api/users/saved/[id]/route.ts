import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { UUID } from "crypto";
import { use } from "react";

type Params = Promise<{ id: UUID }>;

export async function POST(
  request: NextRequest,
  { params }: { params: Params },
) {
  const cookieStore = await cookies();
  const jwt = cookieStore.get("jwt");

  const { id }: { id: UUID } = await params;

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/users/me/liked-media/${id}`,
    {
      method: "POST",
      headers: {
        accept: "*/*",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt?.value}`,
      },
    },
  );

  if (!res.ok) {
    return new NextResponse(res.statusText, { status: res.status });
  }

  const response = NextResponse.json({ status: res.status });
  return response;
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Params },
) {
  const cookieStore = await cookies();
  const jwt = cookieStore.get("jwt");

  const { id }: { id: UUID } = await params;

  console.log(id);

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/users/me/liked-media/${id}`,
    {
      method: "DELETE",
      headers: {
        accept: "*/*",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt?.value}`,
      },
    },
  );

  if (!res.ok) {
    return new NextResponse(res.statusText, { status: res.status });
  }

  const response = NextResponse.json({ status: res.status });
  return response;
}
