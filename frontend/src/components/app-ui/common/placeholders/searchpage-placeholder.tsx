"use client";
import PriceSelect from "@/components/app-ui/common/inputs/PriceSelect";
import FiltersDialog from "@/components/app-ui/common/nav/top-nav-area/filters-dialog/filters-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import basemap from "@/images/basemap.png";
import pin from "@/svg/map-pin.svg";
import { Search, Settings2 } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import DarkButton from "../buttons/dark-button";
import { useForm } from "react-hook-form";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/lib/store";
import SearchUrlFromFiltersForm from "@/lib/func/search-url-from-filters-form";
import { FormData } from "../nav/top-nav-area/filters-dialog/form-data-normalizer";

export function SearchpagePlaceholder() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { defaultSearchValues, setDefaultSearchValues } = useStore();

  const control = useForm<FormData>({
    values: { ...defaultSearchValues } as FormData,
  });

  useEffect(() => {
    typeof defaultSearchValues?.Location === "string" &&
      control.setValue("Location", defaultSearchValues.Location);
  }, [defaultSearchValues]);

  const setArrayType = (
    property: "RentalType" | "PropertyType",
    checked: boolean,
    number: number,
  ) =>
    !checked
      ? control.setValue(property, [...control.getValues()[property], number])
      : control.setValue(
          property,
          [...control.getValues()[property]].filter((item) => item !== number),
        );

  const onSubmit = async (data: FormData) => {
    const searchUrl = SearchUrlFromFiltersForm({ data });
    router.push(searchUrl);
  };

  return (
    <div className="sticky top-0 z-10 flex min-w-[302px] max-w-[302px] grow flex-col gap-2">
      <div className="rounded-3xl bg-white p-1 shadow-[_0px_15px_34px_0px_rgba(0,_0,_0,_0.05),_0px_62px_62px_0px_rgba(0,_0,_0,_0.04),_0px_139px_83px_0px_rgba(0,_0,_0,_0.03),_0px_246px_99px_0px_rgba(0,_0,_0,_0.01)]">
        <div className="group/map relative flex justify-center overflow-hidden rounded-[20px]">
          <Image
            alt=""
            src={basemap}
            width={0}
            height={0}
            className="object-cover transition-all duration-300 group-hover/map:scale-110"
          />
          <DarkButton
            className="absolute bottom-[26px] pr-6"
            onClick={() =>
              router.push(`/search/map?${searchParams.toString()}`)
            }
          >
            <Image
              alt=""
              src={pin}
              width={0}
              height={0}
              className="object-cover"
            />
            <span className="font-[400] text-white md:text-xs lg:text-sm">
              Interactive map view
            </span>
          </DarkButton>
        </div>
      </div>

      <div className="grid gap-2 *:shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.1),0px_62px_62px_0px_rgba(0,_0,_0,_0.09),0px_139px_83px_0px_rgba(0,_0,_0,_0.08)]">
        <span className="flex gap-2 !shadow-none *:shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.1),0px_62px_62px_0px_rgba(0,_0,_0,_0.09),0px_139px_83px_0px_rgba(0,_0,_0,_0.08)]">
          <Select>
            <SelectTrigger className="w-[45%] rounded-lg border-none bg-white">
              <SelectValue placeholder="Rental type" />
            </SelectTrigger>
            <SelectContent className="rounded-lg">
              <SelectGroup className="rounded-lg *:justify-between">
                <SelectItem value="sublet +">Sublet +</SelectItem>
                <SelectItem value="rental">Rental</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className="w-[55%] rounded-lg border-none bg-white">
              <SelectValue placeholder="Property type" />
            </SelectTrigger>
            <SelectContent className="rounded-lg">
              <SelectGroup className="*:justify-between">
                <SelectItem value="apartment">Apartment</SelectItem>
                <SelectItem value="cottage">Cottage</SelectItem>
                <SelectItem value="duplex">Duplex</SelectItem>
                <SelectItem value="House">House</SelectItem>
                <SelectItem value="condo">Condo</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </span>

        <PriceSelect
          defaultMax={defaultSearchValues?.PriceMax}
          defaultMin={defaultSearchValues?.PriceMin}
          onClose={(min, max) =>
            setDefaultSearchValues((current: FormData) =>
              JSON.parse(
                JSON.stringify({ ...current, PriceMax: max, PriceMin: min }),
              ),
            )
          }
          onChange={(min, max) => {
            control.setValue("PriceMin", min);
            control.setValue("PriceMax", max);
          }}
          key={`price-${defaultSearchValues?.PriceMax}-${defaultSearchValues?.PriceMin}`}
        />

        <Input
          type="text"
          placeholder="Enter city"
          {...control.register("Location")}
          className="border-none bg-white"
          onBlur={(e) =>
            setDefaultSearchValues(
              (current: FormData) =>
                ({
                  ...current,
                  Location: e.target.value,
                }) as any,
            )
          }
        />

        <div className="flex gap-2 !shadow-none *:shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.1),0px_62px_62px_0px_rgba(0,_0,_0,_0.09),0px_139px_83px_0px_rgba(0,_0,_0,_0.08)]">
          <Button
            onClick={control.handleSubmit(onSubmit)}
            className="w-full rounded-lg text-white transition hover:bg-blue-700"
          >
            <Search /> Search
          </Button>
          <FiltersDialog>
            <Button className="w-fit rounded-lg !bg-white p-3 text-secondary transition hover:brightness-95">
              <Settings2 />
            </Button>
          </FiltersDialog>
        </div>
      </div>

      <div className="flex grow flex-col gap-4 rounded-3xl bg-white p-4">
        <div className="flex h-full w-full items-center justify-center rounded-[16px] bg-[#ECECEC]"></div>
      </div>
    </div>
  );
}
