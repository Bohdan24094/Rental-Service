import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { use } from "react";
import { UUID } from "node:crypto";

interface NodeRequestInit extends RequestInit {
  duplex?: "half";
}

type Params = Promise<{ id: UUID }>;

export async function POST(
  request: NextRequest,
  { params }: { params: Params },
) {
  const { id }: { id: UUID } = await params;

  const jwt = (await cookies()).get("jwt");

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/listings/${id}/photos`,
    {
      method: "POST",
      headers: {
        accept: "*/*",
        Authorization: `Bearer ${jwt?.value}`,
      },
      body: await request.formData(),
      duplex: "half",
    } as NodeRequestInit,
  );

  if (!res.ok) {
    return new Response(res.statusText, { status: res.status });
  }

  const data = await res.json();
  console.log(data);

  return NextResponse.json({ success: true });
}
