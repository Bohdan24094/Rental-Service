export default async function getSaved({
  page,
  limit,
  status = 0,
}: {
  page: number;
  limit: number;
  status?: 0 | 1 | 2;
}) {
  const queryParams = new URLSearchParams({
    limit: limit.toString(),
    status: status.toString(),
    offset: (page * limit).toString(),
  });

  const res = await fetch(`/api/users/saved?${queryParams.toString()}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) return [];

  const {
    data: { items },
  } = await res.json();

  return items;
}
