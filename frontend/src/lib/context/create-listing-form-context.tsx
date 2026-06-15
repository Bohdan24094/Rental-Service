"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { createContext, ReactElement, useEffect, useState } from "react";
import { SubmitHandler, useForm, UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { UUID } from "crypto";
import { StepperProps } from "@/components/app-ui/common/stepper/stepper";
import createFileFromUrl from "../func/create-file-from-url";
import StandardizeListingFormValues from "../func/standardize";
import update from "@/lib/actions/listing/update-listing";
import { listing } from "@/lib/actions/fun";

const listningSchema = z.object({
  rentalType: z.enum(["rental", "sublet"]),
  propertyType: z.enum(["apartment", "house", "cottage", "duplex", "condo"]),
  contactMethod: z.enum(["calls", "messages", "calls-and-messages"]),
  furnished: z.boolean().optional().nullable(),
  areaM2: z.preprocess((val) => Number(val), z.number().min(1)),
  numberOfRooms: z.preprocess((val) => Number(val), z.number().min(1)),
  location: z.string().min(1),
  price: z.number().min(1),
  utilitiesCovered: z.array(z.string()),
  guarantor: z.boolean(),
  latitude: z.number().optional().nullable(),
  longitude: z.number().optional().nullable(),
  phoneNumber: z.string().min(1),
  agentsInvolved: z.enum(["agent-fee-applies", "no-agent-fee"]),
  onlineTour: z.enum(["will-do", "don’t-want-to"]), // need to change on backend
  floor: z.preprocess(
    (val) => {
      if (val === "" || val === null || val === undefined) return undefined;
      return Number(val);
    },
    z.number({ invalid_type_error: "Введите число" }),
  ),
  totalFloors: z.preprocess(
    (val) => {
      if (val === "" || val === null || val === undefined) return undefined;
      return Number(val);
    },
    z.number({ invalid_type_error: "Введите число" }),
  ),
  deposit: z.number().min(0).optional(),

  checkInDate: z.string(),
  checkOutDate: z.string().optional().nullable(),
  shelter: z.nullable(z.enum(["in-apartment", "on-floor", "in-build"])),

  roomsDescription: z.string().optional(),
  roomDetails: z.record(z.number()),
  furnitureDetails: z.record(z.boolean()),

  furnitureDescription: z.string().optional(), // add to backend

  amenities: z.array(z.string()).optional(),
  rules: z.array(z.string()).optional(),
  description: z.string().min(1),
  photosList: z.array(z.instanceof(File)).min(1).max(5),
});

export type ListingFormData = z.infer<typeof listningSchema>;

export const ListingFormContext = createContext<
  UseFormReturn<ListingFormData> & { UpdateDefultValues: () => void }
>({} as UseFormReturn<ListingFormData> & { UpdateDefultValues: () => void });

export default function CreateListingFormContext({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const SearchParams = useSearchParams();

  const [defultValues, setDefultValues] = useState<ListingFormData | null>(
    null,
  );

  const status = SearchParams.get("status");
  const listingId = SearchParams.get("listingId");

  const { data } = useQuery({
    enabled: Boolean(listingId) && Boolean(status),
    queryKey: [`listning-${listingId}`],
    queryFn: async () =>
      await listing.getListingById({
        id: listingId as UUID,
        status: Number(status) as 0 | 1 | 2,
      }),
  });

  const publishListing = useMutation({
    mutationFn: async (value: ListingFormData) => await listing.publish(value),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [`my-query-0`],
      });
      router.back();
    },
  });

  const updateListing = useMutation({
    mutationFn: async (value: ListingFormData) =>
      await update(value, listingId as UUID, Number(status) as 0 | 1 | 2),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [`listning-${listingId}`],
      });
      queryClient.invalidateQueries({
        queryKey: [`my-query-0`],
      });
      queryClient.invalidateQueries({
        queryKey: [`my-query-1`],
      });
      queryClient.invalidateQueries({
        queryKey: [`my-query-2`],
      });
      router.back();
    },
  });

  const form = useForm<ListingFormData>({
    resolver: zodResolver(listningSchema),
  });

  const onSubmit: SubmitHandler<ListingFormData> = async (value) => {
    if (!Boolean(data) && !Boolean(listingId) && !Boolean(status))
      publishListing.mutate(value);
    else updateListing.mutate(value);
  };

  useEffect(() => {
    if (data) {
      const keys = Object.keys(listningSchema.shape);
      keys.forEach((key) => {
        form.setValue(key as any, data[key]);
      });

      const photos = data.photosUrls
        ? data.photosUrls.map((url: URL) => createFileFromUrl(url))
        : [];
      Promise.all(photos).then((files: File[]) => {
        form.setValue("photosList", files);
        setDefultValues(form.getValues());
      });
    }
  }, [data]);

  const UpdateDefultValues = () =>
    setDefultValues(StandardizeListingFormValues(form.getValues()));

  return (
    <ListingFormContext.Provider
      value={{ ...form, UpdateDefultValues: UpdateDefultValues }}
    >
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="relative flex grow flex-col items-center gap-[44px]"
      >
        {React.isValidElement(children) &&
          React.cloneElement(children as ReactElement<StepperProps>, {
            current_step: 1,
            defaultProps: defultValues,
          })}
      </form>
    </ListingFormContext.Provider>
  );
}
