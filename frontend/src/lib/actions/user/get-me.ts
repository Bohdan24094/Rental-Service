export default async function getMe() {
  const res = await fetch(`/api/users/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) return [];
  const { data } = await res.json();
  return data;
}
