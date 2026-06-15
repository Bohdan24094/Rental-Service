import { UUID } from "crypto";

export default async function removeFromFavorites(listingId: UUID) {
  const res = await fetch(`/api/users/saved/${listingId}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.ok;
}
