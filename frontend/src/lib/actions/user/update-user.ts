import { UserReturnProps } from "@/types/api";

export default async function updateUser({ data }: { data: UserReturnProps }) {
  const res = await fetch(`/api/users/me`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return res.ok;
}
