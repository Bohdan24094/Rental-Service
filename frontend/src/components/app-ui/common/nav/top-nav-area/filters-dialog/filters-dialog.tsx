"use client";
import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import useListingSearchProps from "@/lib/hooks/useListingSearchProps";
import { cn } from "@/lib/utils";
import { Dialog } from "@radix-ui/react-dialog";
import { RefreshCw } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import DarkButton from "../../../buttons/dark-button";
import PrimaryButton from "../../../buttons/primary-button";
import FiltersForm from "./filters-form";
import SearchUrlFromFiltersForm from "@/lib/func/search-url-from-filters-form";
import { FormData } from "./form-data-normalizer";

const defaultValues = {
  RentalType: [],
  PropertyType: [],
  Amenities: [],
  Rules: [],
  Shelter: [],
  UtilitiesCovered: [],
};

export default function FiltersDialog({ children }: { children: ReactNode }) {
  const router = useRouter();
  const mounted = useRef(false);
  const [open, setOpen] = useState(false);
  const [key, setkey] = useState(+new Date());
  const scrollArea = useRef<HTMLElement>(null);
  const [showAll, setShowAll] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { defaultSearchValues, setDefaultSearchValues } = useListingSearchProps(
    { deps: [window.location.pathname, window.location.search] },
  );

  useEffect(
    () => scrollArea.current?.scrollTo({ top: 0, behavior: "smooth" }),
    [showAll],
  );

  const control = useForm<FormData>({
    defaultValues: {
      ...defaultValues,
      ...defaultSearchValues,
    },
  });

  const onSubmit = async ({
    data,
    pathname,
  }: {
    data: FormData;
    pathname?: string;
  }) => {
    setIsLoading(true);
    const searchUrl = SearchUrlFromFiltersForm({
      data,
      pathname,
    });
    router.push(searchUrl);
    window.requestAnimationFrame(() => {
      setTimeout(() => {
        setTimeout(() => {
          setIsLoading(false);
        }, 300);
        setOpen(false);
      }, 300);
    });
  };

  useEffect(() => {
    control.reset({
      ...defaultValues,
      ...defaultSearchValues,
    });
    setkey(+new Date());
  }, [defaultSearchValues]);

  useEffect(() => {
    if (mounted.current)
      !open
        ? setDefaultSearchValues(control.getValues() as FormData)
        : control.reset({
            ...defaultValues,
            ...defaultSearchValues,
          });
    else mounted.current = true;
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className={cn(
          "flex max-h-[calc(100%-64px)] max-w-[576px] flex-col gap-0 overflow-hidden !rounded-3xl bg-white p-0 transition-all duration-300 md:h-[504.4px] lg:h-[574.69px] [&>button]:hidden",
          showAll && "md:h-full lg:h-full",
        )}
      >
        <DialogHeader className="z-10 h-fit p-6 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05),_0px_62px_62px_0px_rgba(0,_0,_0,_0.04),_0px_139px_83px_0px_rgba(0,_0,_0,_0.03),_0px_246px_99px_0px_rgba(0,_0,_0,_0.01)] md:py-4 lg:py-6">
          <DialogTitle className="flex items-center justify-between">
            <span className="font-[600] leading-[42px] text-secondary md:text-[26px] lg:text-[32px]">
              Filters
            </span>
            <Button
              onClick={() => {
                setDefaultSearchValues(defaultValues);
                control.reset(defaultValues);
                setkey(+new Date());
              }}
              className="group relative !m-0 h-fit rounded-full !bg-white p-0 text-muted-text opacity-60 transition-all duration-300 hover:text-primary hover:opacity-100"
            >
              Reset
              <span className="bg-button-muted-text absolute bottom-0 h-[1.5px] w-[0%] rounded-full transition-all duration-300 group-hover:w-full group-hover:bg-primary" />
            </Button>
          </DialogTitle>
          <DialogDescription className="hidden" />
        </DialogHeader>
        <main
          ref={scrollArea}
          className={cn(
            "flex grow overflow-y-hidden transition-all duration-300",
            showAll && "overflow-y-scroll",
          )}
        >
          <FiltersForm
            key={key}
            showAll={showAll}
            control={control}
            setShowAll={setShowAll}
            defaultSearchValues={defaultSearchValues}
          />
        </main>
        <DialogFooter className="z-10 flex h-fit gap-4 bg-white p-6 shadow-[0px_-1px_2px_0px_rgba(0,_0,_0,_0.05),_0px_-3px_3px_0px_rgba(0,_0,_0,_0.04),_0px_-7px_4px_0px_rgba(0,_0,_0,_0.03),_0px_-12px_5px_0px_rgba(0,_0,_0,_0.01)] *:w-full md:py-4 lg:py-6">
          <PrimaryButton
            disabled={isLoading}
            onClick={control.handleSubmit((data) =>
              onSubmit({ data, pathname: "/search/list" }),
            )}
          >
            {isLoading ? (
              <RefreshCw className="animate-spin stroke-white" />
            ) : (
              <span>Apply</span>
            )}
          </PrimaryButton>
          <DarkButton
            onClick={control.handleSubmit((data) =>
              onSubmit({ data, pathname: "/search/map" }),
            )}
          >
            Search on Map
          </DarkButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
