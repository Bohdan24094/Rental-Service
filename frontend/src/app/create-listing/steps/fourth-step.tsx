"use client";
import DarkButton from "@/components/app-ui/common/buttons/dark-button";
import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import SecondaryButton from "@/components/app-ui/common/buttons/secondary-button";
import {
  StepItem,
  StepperApi,
  StepProps,
} from "@/components/app-ui/common/stepper/stepper";
import { useContext, useEffect, useState } from "react";

import {
  CheckboxGroup,
  CheckboxItem,
} from "@/components/app-ui/common/inputs/checkbox-group";
import DatePicker from "@/components/ui/data-picker";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { ListingFormContext } from "@/context/create-listing-form-context";
import FurnitureDropdownMenu from "./steps-ui/furniture-dropdown-menu";
import ListingFormTitle from "./steps-ui/listening-title";
import RoomsDropdownMenu from "./steps-ui/rooms-dropdown-menu";
import { Amenities } from "@/lib/enums/Amenities";
import { Rules } from "@/lib/enums/Rules";
import { Shelter } from "@/lib/enums/Shelter";

export default function FourthStep({ defaultProps }: StepProps) {
  const {
    trigger,
    setValue,
    register,
    getValues,
    clearErrors,
    UpdateDefultValues,
    formState: { errors },
  } = useContext(ListingFormContext);

  const stpperApi = useContext(StepperApi);
  const [key, setKey] = useState(+new Date());
  const [rules, setRules] = useState<Array<string>>([]);
  const [checkInDate, setCheckInDate] = useState<string>(
    getValues()?.checkInDate || "",
  );
  const [amenities, setAmenities] = useState<Array<string>>([]);
  const [roomDetails, setRoomDetails] = useState<Record<string, number>>({});
  const [shelter, setShelter] = useState<
    "in-apartment" | "on-floor" | "in-build" | null
  >(null);
  const [furnitureDetails, setFurnitureDetails] = useState<
    Record<string, boolean>
  >({});

  const hendaleNext = async () => {
    const isValide = await trigger([
      "floor",
      "areaM2",
      "checkInDate",
      "numberOfRooms",
    ]);
    if (isValide) {
      UpdateDefultValues();
      stpperApi.Next();
      clearErrors();
    }
  };

  useEffect(() => setValue("rules", rules), [rules]);
  useEffect(() => setValue("shelter", shelter), [shelter]);
  useEffect(() => setValue("amenities", amenities), [amenities]);
  useEffect(() => setValue("roomDetails", roomDetails), [roomDetails]);
  useEffect(() => {
    setValue("checkInDate", checkInDate), clearErrors("checkInDate");
  }, [checkInDate]);
  useEffect(
    () => setValue("furnitureDetails", furnitureDetails),
    [furnitureDetails],
  );

  useEffect(() => {
    if (defaultProps) {
      defaultProps.roomDetails && setRoomDetails(defaultProps.roomDetails);
      defaultProps.checkInDate && setCheckInDate(defaultProps.checkInDate);
      defaultProps.furnitureDetails &&
        setFurnitureDetails(defaultProps.furnitureDetails);

      setShelter(
        defaultProps.shelter !== null
          ? (Shelter[defaultProps.shelter] as any)
          : defaultProps.shelter,
      );

      defaultProps.rules &&
        setRules(defaultProps.rules.map((rule) => Rules[Number(rule)]));
      defaultProps.amenities &&
        setAmenities(
          defaultProps.amenities.map((amenitie) => Amenities[Number(amenitie)]),
        );
      setKey(+new Date());
    }
  }, [defaultProps]);

  return (
    <StepItem className="relative flex h-full gap-8 *:relative *:flex *:cursor-pointer *:flex-col *:overflow-hidden *:rounded-3xl *:bg-white *:shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D,0px_139px_83px_0px_#00000008,0px_246px_99px_0px_#00000003]">
      <main className="flex grow flex-col gap-6 p-6">
        <section className="relative flex h-[calc(100%-64px)] grow gap-6">
          <div className="grid w-1/3 grid-cols-1 grid-rows-[auto_1fr_auto] flex-col gap-[10px]">
            <div className="flex flex-nowrap gap-4">
              <div className="flex min-w-[calc(65%-8px)] flex-col gap-[10px]">
                <ListingFormTitle>Floor *</ListingFormTitle>
                <div className="flex items-center gap-1">
                  <Input
                    min={0}
                    maxLength={2}
                    type="number"
                    {...register("floor")}
                    placeholder="Your floor"
                    className={cn(
                      errors.floor?.message &&
                        "border-red-300 bg-red-100 !ring-red-400 transition-all placeholder:text-red-600",
                    )}
                  />
                  <span>—</span>
                  <Input
                    min={0}
                    maxLength={2}
                    type="number"
                    {...register("totalFloors")}
                    placeholder="Total"
                    className={cn(
                      errors.floor?.message &&
                        "border-red-300 bg-red-100 !ring-red-400 transition-all placeholder:text-red-600",
                    )}
                  />
                </div>
              </div>

              <div className="flex min-w-[calc(35%-8px)] flex-col gap-[10px]">
                <ListingFormTitle>Rooms count *</ListingFormTitle>
                <Input
                  min={0}
                  type="number"
                  maxLength={2}
                  placeholder="№"
                  {...register("numberOfRooms")}
                  className={cn(
                    errors.numberOfRooms?.message &&
                      "border-red-300 bg-red-100 !ring-red-400 transition-all placeholder:text-red-600",
                  )}
                />
              </div>
            </div>

            <div className="relative flex flex-col gap-[10px]">
              <ListingFormTitle>Rooms details</ListingFormTitle>
              <div className="flex gap-[10px] *:w-full">
                <RoomsDropdownMenu
                  selectedRooms={roomDetails}
                  setSelectedRooms={setRoomDetails}
                />
              </div>
              <Textarea
                {...register("roomsDescription")}
                className="grow resize-none !text-sm"
                placeholder="Enter the names of existing rooms"
              />
            </div>

            <div className="relative flex items-end gap-4">
              <div className="flex w-1/2 flex-col gap-[10px]">
                <ListingFormTitle>m² *</ListingFormTitle>
                <label className="relative flex items-center">
                  <Input
                    type="text"
                    {...register("areaM2")}
                    placeholder="m² of the property"
                    className={cn(
                      errors.areaM2?.message &&
                        "border-red-300 bg-red-100 !ring-red-400 transition-all placeholder:text-red-600",
                    )}
                    onKeyDown={(e) =>
                      !/[0-9]/.test(e.key) &&
                      e.key !== "Backspace" &&
                      e.key !== "Delete" &&
                      e.key !== "ArrowLeft" &&
                      e.key !== "ArrowRight" &&
                      e.key !== "Tab" &&
                      e.preventDefault()
                    }
                  />
                  {/* <span className="absolute right-3 whitespace-pre text-muted-foreground opacity-100">
                    {" "}
                    / m²
                  </span> */}
                </label>
              </div>
              <div className="flex w-1/2 flex-col gap-[10px]">
                <ListingFormTitle>Date of Entry *</ListingFormTitle>
                <DatePicker
                  dir="rtl"
                  placeholder="Entry"
                  defaultValue={
                    Boolean(checkInDate) ? new Date(checkInDate) : undefined
                  }
                  onChange={setCheckInDate}
                  className={cn(
                    "w-full",
                    errors.checkInDate?.message &&
                      "border-red-300 bg-red-100 !ring-red-400 transition-all *:text-red-600 hover:bg-red-200",
                  )}
                />
              </div>
            </div>
          </div>

          <div className="flex w-1/3 flex-col gap-[14.5px]">
            <div className="flex grow flex-col gap-[10px]">
              <ListingFormTitle>Amenities</ListingFormTitle>
              <div
                key={`amenities-${key}`}
                className="grid grid-cols-2 gap-x-1 gap-y-2"
              >
                <CheckboxItem
                  value="balcony"
                  onChange={setAmenities}
                  defaultActive={amenities.includes("balcony")}
                >
                  Balcony
                </CheckboxItem>
                <CheckboxItem
                  value="parking"
                  onChange={setAmenities}
                  defaultActive={amenities.includes("parking")}
                >
                  Parking
                </CheckboxItem>
                <CheckboxItem
                  value="elevator"
                  onChange={setAmenities}
                  defaultActive={amenities.includes("elevator")}
                >
                  Elevator
                </CheckboxItem>
                <CheckboxItem
                  value="roof-access"
                  onChange={setAmenities}
                  defaultActive={amenities.includes("roof-access")}
                >
                  Roof
                </CheckboxItem>
                <CheckboxItem
                  value="gym"
                  onChange={setAmenities}
                  defaultActive={amenities.includes("gym")}
                >
                  Gym
                </CheckboxItem>
                <CheckboxItem
                  value="storage-room"
                  onChange={setAmenities}
                  defaultActive={amenities.includes("storage-room")}
                >
                  Some
                </CheckboxItem>
              </div>
            </div>

            <div className="flex flex-col gap-[10px]">
              <ListingFormTitle>Shelter</ListingFormTitle>
              <CheckboxGroup
                onChange={setShelter}
                defaultValue={shelter}
                key={`shelter-${key}`}
                className="flex flex-col gap-2 *:grow"
              >
                <CheckboxItem value="in-apartment">In apartment</CheckboxItem>
                <CheckboxItem value="on-floor">On floor</CheckboxItem>
                <CheckboxItem value="in-build">In build</CheckboxItem>
              </CheckboxGroup>
            </div>
          </div>

          <div className="flex w-1/3 flex-col gap-[14.5px]">
            <div className="flex grow flex-col gap-[10px]">
              <ListingFormTitle>Furniture</ListingFormTitle>
              <FurnitureDropdownMenu
                selectedFurniture={furnitureDetails}
                setSelectedFurniture={setFurnitureDetails}
              />
              <Textarea
                className="grow resize-none !text-sm"
                placeholder="Fill in furniture"
                {...register("furnitureDescription")}
              />
            </div>

            <div className="flex flex-col gap-[10px]">
              <ListingFormTitle>Rules</ListingFormTitle>
              <div
                key={`rules-${key}`}
                className="grid grid-cols-1 gap-2 gap-x-1 gap-y-2 *:grow"
              >
                <CheckboxItem
                  value="no-animals"
                  onChange={setRules}
                  defaultActive={rules.includes("no-animals")}
                >
                  No animals
                </CheckboxItem>
                <CheckboxItem
                  value="no-smoking"
                  onChange={setRules}
                  defaultActive={rules.includes("no-smoking")}
                >
                  No smoking
                </CheckboxItem>
                <CheckboxItem
                  value="no-parties"
                  onChange={setRules}
                  defaultActive={rules.includes("no-parties")}
                >
                  No parties
                </CheckboxItem>
              </div>
            </div>
          </div>
        </section>
        <footer className="flex justify-between">
          <DarkButton
            onClick={() => {
              UpdateDefultValues();
              stpperApi.Back();
            }}
            className="md:min-w-[128px] lg:min-w-[158px]"
          >
            Back
          </DarkButton>
          <span className="flex gap-4">
            <SecondaryButton className="md:min-w-[128px] lg:min-w-[158px]">
              Save & Exit
            </SecondaryButton>
            <PrimaryButton
              onClick={hendaleNext}
              className="md:min-w-[128px] lg:min-w-[158px]"
            >
              Next
            </PrimaryButton>
          </span>
        </footer>
      </main>
    </StepItem>
  );
}
