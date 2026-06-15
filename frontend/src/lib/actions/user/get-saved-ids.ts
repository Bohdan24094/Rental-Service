export default async function getSavedIds() {
  const res = await fetch(`/api/users/saved-ids`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) return [];
  const { data } = await res.json();
  return data;
}
