export default async function getMyListings({ status }: { status: 0 | 1 | 2 }) {
  const queryParams = new URLSearchParams({
    status: status.toString(),
  });

  const res = await fetch(`/api/listings/get-my?${queryParams.toString()}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const {
    data: { items },
  } = await res.json();

  return items;
}
