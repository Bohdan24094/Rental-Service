import { UUID } from "crypto";

export default async function remove({
  id,
  currentStatus,
}: {
  id: UUID;
  currentStatus: 0 | 1 | 2;
}) {
  const queryParams = new URLSearchParams({
    listingId: id.toString(),
    status: currentStatus.toString(),
  });

  const res = await fetch(`/api/listings/delete?${queryParams.toString()}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });

  return res.ok;
}
