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
import SearchUrlFromFiltersForm from "@/lib/func/search-url-from-filters-form";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Search, Settings2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FormData } from "../nav/top-nav-area/filters-dialog/form-data-normalizer";

export default function MapOverlay({ isCardOpen }: { isCardOpen?: boolean }) {
  const router = useRouter();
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
    <div
      className={cn(
        "grid h-fit w-full grid-cols-3 transition-all will-change-[opacity] *:shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.1),0px_62px_62px_0px_rgba(0,_0,_0,_0.09),0px_139px_83px_0px_rgba(0,_0,_0,_0.08)] md:gap-3 lg:gap-4",
        isCardOpen && "opacity-0",
      )}
    >
      <Select>
        <SelectTrigger className="w-full rounded-lg border-none bg-white">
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
        <SelectTrigger className="w-full rounded-lg border-none bg-white">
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

      <div className="flex !shadow-none *:shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.1),0px_62px_62px_0px_rgba(0,_0,_0,_0.09),0px_139px_83px_0px_rgba(0,_0,_0,_0.08)] md:gap-3 lg:gap-4">
        <Button
          onClick={control.handleSubmit(onSubmit)}
          className="w-full rounded-lg text-white transition hover:bg-blue-700 md:h-8 md:text-xs lg:h-10 lg:text-sm"
        >
          <Search className="md:!size-3.5 lg:!size-4" /> Search
        </Button>
        <FiltersDialog>
          <Button className="w-fit rounded-lg !bg-white p-3 text-secondary transition hover:brightness-95 md:size-8 lg:size-10">
            <Settings2 className="md:!size-3.5 lg:!size-4" />
          </Button>
        </FiltersDialog>
      </div>
    </div>
  );
}
