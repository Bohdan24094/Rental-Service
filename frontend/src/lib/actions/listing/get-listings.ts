export default async function getListings({
  page,
  limit,
  status = 0,
  search = "",
}: {
  page: number;
  limit: number;
  search?: string;
  status?: 0 | 1 | 2;
}) {
  const searchParams = new URLSearchParams(search);

  const queryParams = new URLSearchParams({
    Limit: limit.toString(),
    Status: status.toString(),
    Offset: (page * limit).toString(),
  });

  const res = await fetch(
    `/api/listings/get-all/?${searchParams.toString()}&${queryParams.toString()}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  const {
    data: { items },
  } = await res.json();

  return items;
}
