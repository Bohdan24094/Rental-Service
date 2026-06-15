import WhiteButton from "@/components/app-ui/common/buttons/white-button";
import MyListingCard from "@/components/app-ui/common/listning/my-listning-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TabsContent } from "@/components/ui/tabs";
import { listing } from "@/lib/actions/fun";
import { ListningStatus } from "@/lib/enums/ListningStatus";
import { cn } from "@/lib/utils";
import CreateListingInvert from "@/svg/create-listing-invert.svg";
import MyListingsPic from "@/svg/my-listings-pic.svg";
import MyListningsBg from "@/svg/my-listnings-bg.svg";
import { ListingReturnProps } from "@/types/api";
import { useQuery } from "@tanstack/react-query";
import { Satellite } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function MyListnings() {
  const [status, setStatus] = useState<0 | 1 | 2>(0);

  const { data } = useQuery({
    queryKey: [`my-query-${status}`],
    queryFn: async () => await listing.getMyListings({ status: status }),
  });

  return (
    <TabsContent
      value="my-listings"
      className="relative !m-0 flex max-h-full w-full flex-col items-center justify-center rounded-tl-4xl pt-8 data-[state=inactive]:hidden"
    >
      <Image
        className="fixed right-2 top-[88px] -z-10 h-fit mix-blend-darken md:w-[calc(100%-387px)] lg:w-[calc(100%-431px)]"
        src={MyListningsBg}
        alt=""
      />

      <div
        style={{
          background:
            "radial-gradient(84.78% 82% at 51.53% 18%, rgba(9, 139, 248, 0.6) 0%, rgba(255, 255, 255, 0.6) 62%)",
        }}
        className="fixed -top-1/4 right-2 -z-10 h-screen opacity-35 mix-blend-darken md:w-[calc(100%-387px)] lg:w-[calc(100%-431px)]"
      />

      <div className="relative flex h-full w-full flex-col gap-6 pl-8">
        <Card
          style={{
            background:
              "linear-gradient(152.84deg, #0A6EBE 16.66%, #0984E7 38.52%, #098EFA 69.54%, #0A6EBE 102.08%)",
          }}
          className="relative flex flex-col overflow-hidden rounded-3xl border-none p-8 pr-4 *:p-0 md:h-[230px] lg:h-[247px]"
        >
          <CardContent className="relative z-10 flex h-full flex-col justify-between gap-4 space-y-0 p-0 *:text-white">
            <span className="flex flex-col gap-4">
              <h1 className="font-[600] leading-10 md:text-[36px] lg:text-[40px]">
                Manage Your Listings Easily!
              </h1>
              <p className="z-10 font-[400] md:w-[380px] md:text-sm lg:w-[435px] lg:text-base">
                Keep track of your active, archived, and draft listings in one
                place. Ready to add a new one?
              </p>
            </span>

            <Link href="/create-listing">
              <WhiteButton className="w-[194px] rounded-full !bg-white md:h-9 lg:h-10">
                <>
                  <Image src={CreateListingInvert} alt="" />
                  <span className="text-primary">Create New Listing</span>
                </>
              </WhiteButton>
            </Link>
          </CardContent>
          <Image
            className="absolute bottom-0 right-0 md:size-40 lg:size-48 xl:size-[221px]"
            src={MyListingsPic}
            alt=""
          />
        </Card>

        <div className="z-10 flex items-center justify-between rounded-3xl">
          <p className="flex items-end gap-2">
            <b className="font-[600] text-[#08162B] mdl:text-2xl lg:text-3xl">
              My Listings
            </b>
          </p>

          <div
            className={cn(
              "*:rounded-full mdl:*:font-[500]",
              "mdl:*:text-xs",
              "lg:*:text-[14px]",
            )}
          >
            <Button
              onClick={() => setStatus(0)}
              className={cn(
                "bg-transparent text-secondary transition-all duration-300",
                ListningStatus[status] === "active" &&
                  "bg-white text-primary shadow-[0px_0px_1px_0px_rgba(0,_0,_0,_0.1),_0px_2px_2px_0px_rgba(0,_0,_0,_0.09),_0px_4px_2px_0px_rgba(0,_0,_0,_0.05)] hover:!bg-white",
              )}
            >
              Active
            </Button>
            <Button
              onClick={() => setStatus(1)}
              className={cn(
                "bg-transparent text-secondary transition-all duration-300",
                ListningStatus[status] === "archived" &&
                  "bg-white text-primary shadow-[0px_0px_1px_0px_rgba(0,_0,_0,_0.1),_0px_2px_2px_0px_rgba(0,_0,_0,_0.09),_0px_4px_2px_0px_rgba(0,_0,_0,_0.05)] hover:!bg-white",
              )}
            >
              Archived
            </Button>
            <Button
              onClick={() => setStatus(2)}
              className={cn(
                "bg-transparent text-secondary transition-all duration-300",
                ListningStatus[status] === "draft" &&
                  "bg-white text-primary shadow-[0px_0px_1px_0px_rgba(0,_0,_0,_0.1),_0px_2px_2px_0px_rgba(0,_0,_0,_0.09),_0px_4px_2px_0px_rgba(0,_0,_0,_0.05)] hover:!bg-white",
              )}
            >
              Draft
            </Button>
          </div>
        </div>

        <div
          className={cn(
            "flex flex-col gap-6 *:grow",
            !Boolean(data?.length) && "grow",
          )}
        >
          {data?.length ? (
            data.map((props: ListingReturnProps, index: number) => (
              <MyListingCard
                key={index}
                props={props}
                currentStatus={status}
                desiredStatus={status === 0 ? 1 : 0}
              />
            ))
          ) : (
            <div className="flex h-full w-full animate-pulse flex-col items-center justify-center text-slate-400">
              <Satellite size={200} className="stroke-[1.2]" />
              <span className="text-2xl">Is nothing here</span>
            </div>
          )}
        </div>
      </div>
    </TabsContent>
  );
}
