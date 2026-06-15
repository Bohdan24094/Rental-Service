import StandardizeListingFormValues from "@/lib/func/standardize";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const jwt = cookieStore.get("jwt");
  const body = await request.json();

  delete body.photosList;

  const res = await fetch(`${process.env.BACKEND_API_URL}/listings`, {
    method: "POST",
    headers: {
      accept: "*/*",
      "Content-Type": "application/json",
      Authorization: `Bearer ${jwt?.value}`,
    },
    body: JSON.stringify(StandardizeListingFormValues(body)),
  });

  if (!res.ok) {
    return new NextResponse(res.statusText, { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json(data);
}
