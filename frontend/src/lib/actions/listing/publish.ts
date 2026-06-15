import { ListingFormData } from "@/context/create-listing-form-context";

export default async function publish(data: ListingFormData) {
  //   Send Data

  const res = await fetch(`/api/listings/publish`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...data, status: 2 }),
  });

  if (!res.ok) return { success: res.ok };

  const {
    data: { listingId },
  } = await res.json();

  //   Send Photo

  const formData = new FormData();

  data.photosList.forEach((file) => {
    formData.append("files", file);
  });

  const res_photo = await fetch(`/api/listings/photos/${listingId}`, {
    method: "POST",
    body: formData,
  });

  if (!res_photo.ok) return { success: res_photo.ok };

  const queryParams = new URLSearchParams({
    id: listingId.toString(),
    status: "2",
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
