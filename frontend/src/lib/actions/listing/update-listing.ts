import { ListingFormData } from "@/context/create-listing-form-context";
import { UUID } from "crypto";

export default async function updateListing(
  data: ListingFormData,
  id: UUID,
  status: 0 | 1 | 2,
) {
  //   Send Data

  const UpdateQueryParams = new URLSearchParams({
    ListingId: id.toString(),
    CurrentStatus: status.toString(),
  });

  const res = await fetch(
    `/api/listings/update?${UpdateQueryParams.toString()}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    },
  );

  if (!res.ok) return { success: res.ok };

  //   Send Photo

  const formData = new FormData();

  data.photosList.forEach((file) => {
    formData.append("files", file);
  });

  const res_photo = await fetch(`/api/listings/photos/${id}`, {
    method: "POST",
    body: formData,
  });

  if (!res_photo.ok) return { success: res_photo.ok };

  const queryParams = new URLSearchParams({
    id: id.toString(),
    status: status.toString(),
  });

  const res_status = await fetch(
    `/api/listings/status/?${queryParams.toString()}`,
    {
      method: "PATCH",
      body: JSON.stringify({
        desiredStatus: 0,
      }),
    },
  );

  if (!res_status.ok) return { success: res_status.ok };
  const { success } = await res_status.json();

  return { success: success };
}
