"use client";
import Badge from "@/components/app-ui/common/badges/badge";
import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Textarea } from "@/components/ui/textarea";
import default_profile_pic from "@/images/profile-base-pic.png";
import { Amenities } from "@/lib/enums/Amenities";
import { OnlineTour } from "@/lib/enums/OnlineTour";
import { PropertyType } from "@/lib/enums/PropertyType";
import { RentalType } from "@/lib/enums/RentalType";
import { Rules } from "@/lib/enums/Rules";
import { Shelter } from "@/lib/enums/Shelter";
import { UtilitiesCovered } from "@/lib/enums/UtilitiesCovered";
import send from "@/svg/send.svg";
import verified from "@/svg/verified.svg";
import { ListingReturnProps } from "@/types/api";
import { format } from "date-fns";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { Dispatch, SetStateAction } from "react";

export default function ListningAccording({
  props,
  setIsCardOpen,
  defaultAccording,
  setDefaultAccording,
}: {
  defaultAccording: Array<string>;
  props: ListingReturnProps | undefined;
  setDefaultAccording: Dispatch<SetStateAction<Array<string>>>;
  setIsCardOpen: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div className="relative flex overflow-hidden bg-white shadow-[-1px_3px_8px_0px_rgba(28,_28,_28,_0.05),_-5px_13px_14px_0px_rgba(28,_28,_28,_0.04),_-12px_29px_19px_0px_rgba(28,_28,_28,_0.03),_-22px_52px_23px_0px_rgba(28,_28,_28,_0.01)]">
      <div className="w-full overflow-x-hidden overflow-y-scroll pb-[88px]">
        <Accordion
          value={defaultAccording}
          onValueChange={setDefaultAccording}
          type="multiple"
          className="w-full"
        >
          <AccordionItem value="about-apartment">
            <AccordionTrigger className="flex justify-start gap-5 p-6 font-[600]">
              About apartment
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-6 pl-[69px]">
              <div className="h-[1px] w-full bg-button" />

              <div className="grid grid-cols-3 gap-6">
                <span className="flex flex-col gap-1">
                  <span className="text-xs font-[400] text-muted-text">
                    Rental type
                  </span>
                  <b className="font-[500] capitalize md:text-base lg:text-sm">
                    {props ? RentalType[props.rentalType] : "—"}
                  </b>
                </span>

                <span className="flex flex-col gap-1">
                  <span className="text-xs font-[400] text-muted-text">
                    Property type
                  </span>
                  <b className="font-[500] capitalize md:text-base lg:text-sm">
                    {props ? PropertyType[props?.propertyType] : "—"}
                  </b>
                </span>

                <span className="flex flex-col gap-1">
                  <span className="text-xs font-[400] text-muted-text">
                    Living area
                  </span>
                  <b className="font-[500] md:text-base lg:text-sm">
                    {props?.areaM2}m<sup>2</sup>
                  </b>
                </span>

                <span className="flex flex-col gap-1">
                  <span className="text-xs font-[400] text-muted-text">
                    Floor
                  </span>
                  <b className="font-[500] md:text-base lg:text-sm">
                    {props?.floor}/{props?.totalFloors}
                  </b>
                </span>

                <span className="col-start-2 col-end-4 flex flex-col gap-1">
                  <span className="text-xs font-[400] text-muted-text">
                    Date of Entry
                  </span>
                  <b className="font-[500] md:text-base lg:text-sm">
                    {props
                      ? format(new Date(props.checkInDate), "MM/dd/yyyy")
                      : "—"}
                  </b>
                </span>

                <span className="flex flex-col gap-1">
                  <span className="text-xs font-[400] text-muted-text">
                    Shelter
                  </span>
                  <b className="font-[500] capitalize md:text-base lg:text-sm">
                    {props
                      ? props.shelter !== null
                        ? Shelter[props.shelter].toString().replaceAll("-", " ")
                        : "—"
                      : "—"}
                  </b>
                </span>

                <span className="col-start-2 col-end-4 flex flex-col gap-1">
                  <span className="text-xs font-[400] text-muted-text">
                    Online tour of property
                  </span>
                  <b className="font-[500] capitalize md:text-base lg:text-sm">
                    {props
                      ? OnlineTour[Number(props.onlineTour)]
                          .toString()
                          .replaceAll("-", " ")
                      : "—"}
                  </b>
                </span>
              </div>

              <div className="h-[1px] w-full bg-button" />

              <div className="flex flex-col gap-2">
                <b className="font-[600] text-secondary md:text-base lg:text-sm">
                  Amenities
                </b>
                <div className="flex flex-wrap gap-2 pr-6 capitalize">
                  {props?.amenities.map((amenitie, index) => (
                    <Badge key={`${amenitie}-${index}`}>
                      {Amenities[Number(amenitie)]}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="h-[1px] w-full bg-button" />

              <div className="flex flex-col gap-2">
                <b className="font-[600] text-secondary md:text-base lg:text-sm">
                  Rules
                </b>
                <div className="flex flex-wrap gap-2 pr-6 capitalize">
                  {props?.rules.map((rule, index) => (
                    <Badge key={`${rule}-${index}`}>
                      {Rules[Number(rule)]}
                    </Badge>
                  ))}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="room-and-furniture">
            <AccordionTrigger className="flex justify-start gap-5 p-6 font-[600]">
              Room and Furniture
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-6 pl-[69px]">
              <div className="h-[1px] w-full bg-button" />

              <div className="flex flex-col gap-2">
                <b className="font-[600] text-secondary md:text-base lg:text-sm">
                  Room
                </b>
                <div className="flex flex-wrap gap-2 pr-6">
                  {props &&
                    Object.entries(props.roomDetails).map((room, index) => (
                      <Badge
                        key={`${room[1]}-${index}`}
                        count={room[1] > 1 ? room[1] : undefined}
                      >
                        {room[0]}
                      </Badge>
                    ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <b className="font-[600] text-secondary md:text-base lg:text-sm">
                  Furniture
                </b>
                <div className="flex flex-wrap gap-2 pr-6">
                  {props &&
                    Object.keys(props.furnitureDetails).map(
                      (furniture, index) =>
                        props.furnitureDetails[furniture] && (
                          <Badge key={`${furniture}-${index}`}>
                            {furniture}
                          </Badge>
                        ),
                    )}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="rental-conditions">
            <AccordionTrigger className="flex justify-start gap-5 p-6 font-[600]">
              Rental conditions
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-6 pl-[69px]">
              <div className="h-[1px] w-full bg-button" />

              <div className="flex flex-col gap-2">
                <b className="font-[600] text-secondary md:text-base lg:text-sm">
                  Utilities covered by landlord
                </b>
                <div className="flex flex-wrap gap-2 pr-6 capitalize">
                  {props?.utilitiesCovered.length ? (
                    props?.utilitiesCovered.map((utilitie, index) => (
                      <Badge key={`${utilitie}-${index}`}>
                        {UtilitiesCovered[Number(utilitie)]}
                      </Badge>
                    ))
                  ) : (
                    <Badge>None</Badge>
                  )}
                </div>
              </div>

              <div className="h-[1px] w-full bg-button" />

              <div className="flex flex-col gap-4">
                <span className="mr-6 flex items-center justify-between border-b border-button">
                  <span className="font-[400] text-muted-text md:text-xs lg:text-sm">
                    Agent fee
                  </span>
                  <b className="font-[600] md:text-lg lg:text-xl">
                    {props && props.agentsInvolved === "agent-fee-applies"
                      ? "Yes"
                      : "No"}
                  </b>
                </span>

                <span className="mr-6 flex items-center justify-between border-b border-button">
                  <span className="font-[400] text-muted-text md:text-xs lg:text-sm">
                    Guarantor
                  </span>
                  <b className="font-[600] md:text-lg lg:text-xl">
                    {props && props.guarantor ? "Yes" : "No"}
                  </b>
                </span>

                <span className="mr-6 flex items-center justify-between border-b border-button">
                  <span className="font-[400] text-muted-text md:text-xs lg:text-sm">
                    Arnona(tax)
                  </span>
                  <b className="font-[600] md:text-lg lg:text-xl">3 295₪</b>
                </span>

                <span className="mr-6 flex items-center justify-between border-b border-button">
                  <span className="font-[400] text-muted-text md:text-xs lg:text-sm">
                    Deposit
                  </span>
                  <b className="font-[600] md:text-lg lg:text-xl">
                    {props && props.deposit
                      ? Math.round(props.deposit) + "₪"
                      : "—"}
                  </b>
                </span>

                <span className="mr-6 flex items-center justify-between">
                  <span className="font-[400] text-muted-text md:text-xs lg:text-sm">
                    Rental price
                  </span>
                  <b className="font-[600] md:text-lg lg:text-xl">
                    {props && props.price ? Math.round(props.price) + "₪" : "—"}
                  </b>
                </span>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="contacts">
            <AccordionTrigger className="flex justify-start gap-5 p-6 font-[600]">
              Contacts
            </AccordionTrigger>
            <AccordionContent className="relative flex flex-col gap-6 pl-[69px] pr-6">
              <div className="relative flex h-[79px] w-full justify-center overflow-hidden rounded-lg">
                <Image
                  alt=""
                  width={0}
                  height={0}
                  className="absolute left-0 top-0 h-full w-full object-cover"
                  src={default_profile_pic}
                />
              </div>
              <div className="absolute ml-4 mt-4 h-[86px] w-[86px] rounded-full border border-white bg-slate-300"></div>

              <div className="flex items-center justify-between">
                <span className="flex flex-col">
                  <b className="flex items-center gap-[10px] font-[600] md:text-base lg:text-lg">
                    Eagle’s Peak <Image src={verified} alt="" />
                  </b>
                  <span className="text-xs font-[400] text-muted-text">
                    On shutafim since october 2023
                  </span>
                </span>
                {/* <PrimaryButton className="min-w-0 px-5">
                  Subscribe
                </PrimaryButton> */}
              </div>

              <span className="relative">
                <Textarea
                  className="h-[88px] resize-none pr-8"
                  placeholder="Write a message to Eagle’s Peak"
                />
                <button className="absolute right-[18px] top-[10px]">
                  <Image src={send} alt="" />
                </button>
              </span>

              <div className="flex flex-wrap gap-2">
                <Badge className="bg-secondary font-[500] text-white">
                  Are you still handing it in?
                </Badge>

                <Badge className="bg-secondary font-[500] text-white md:hidden lg:flex">
                  Is there a layout?
                </Badge>

                <Badge className="bg-secondary font-[500] text-white">
                  When can i watch it?
                </Badge>

                <Badge className="bg-secondary font-[500] text-white md:hidden lg:flex">
                  Is bargaining appropriate?
                </Badge>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <div className="absolute bottom-0 w-full bg-white p-6">
        <PrimaryButton
          className="w-full px-0"
          onClick={() => setIsCardOpen((current) => !current)}
        >
          Click to hide more details <ChevronRight />
        </PrimaryButton>
      </div>
    </div>
  );
}
