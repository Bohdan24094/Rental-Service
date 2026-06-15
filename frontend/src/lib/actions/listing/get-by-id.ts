import { UUID } from "crypto";

export default async function getListingById({
  id,
  status = 0,
}: {
  id: UUID;
  status: 0 | 1 | 2;
}) {
  const queryParams = new URLSearchParams({
    listingId: id.toString(),
    status: status.toString(),
  });

  const res = await fetch(`/api/listings/id?${queryParams.toString()}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const { data } = await res.json();
  return data;
}
