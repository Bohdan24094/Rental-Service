import { UUID } from "crypto";

export default async function statusUpdate({
  id,
  currentStatus,
  desiredStatus,
}: {
  id: UUID;
  currentStatus: 0 | 1 | 2;
  desiredStatus: 0 | 1 | 2;
}) {
  const queryParams = new URLSearchParams({
    id: id.toString(),
    status: currentStatus.toString(),
  });

  const res = await fetch(`/api/listings/status/?${queryParams.toString()}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      desiredStatus: desiredStatus,
    }),
  });

  return res.ok;
}
