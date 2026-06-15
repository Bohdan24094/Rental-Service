import StandardizeListingFormValues from "@/lib/func/standardize";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function PUT(request: Request) {
  const { searchParams } = new URL(request.url);

  const queryParams = new URLSearchParams({
    ListingId: searchParams.get("ListingId") ?? "",
    CurrentStatus: searchParams.get("CurrentStatus") ?? "",
  });

  const cookieStore = await cookies();
  const jwt = cookieStore.get("jwt");
  const body = await request.json();

  delete body.photosList;

  console.log(queryParams.toString());

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/listings/update?${queryParams.toString()}`,
    {
      method: "PUT",
      headers: {
        accept: "*/*",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt?.value}`,
      },
      body: JSON.stringify(StandardizeListingFormValues(body)),
    },
  );

  if (!res.ok) {
    return new NextResponse(res.statusText, { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json(data);
}
