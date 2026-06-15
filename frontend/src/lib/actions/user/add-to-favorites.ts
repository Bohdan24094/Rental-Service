import { UUID } from "crypto";

export default async function addFromFavorites(listingId: UUID) {
  const res = await fetch(`/api/users/saved/${listingId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.ok;
}
