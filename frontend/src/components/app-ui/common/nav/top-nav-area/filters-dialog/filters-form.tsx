import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  AirVent,
  Armchair,
  ArrowUpDown,
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  CigaretteOff,
  DoorOpen,
  Dumbbell,
  HandCoins,
  Handshake,
  LampDesk,
  ParkingSquare,
  PartyPopper,
  Squirrel,
  Store,
  UserCheck,
  Users,
  Vault,
} from "lucide-react";
import { Dispatch, SetStateAction } from "react";
import { UseFormReturn } from "react-hook-form";
import FormCheckbox from "./form-ui/form-checkbox";
import { NumberRange } from "./form-ui/number-range";
import PriceRange from "./form-ui/price-range";
import FromToDatePicker from "./from-to-date-picker";
import { FormData } from "./form-data-normalizer";

export default function FiltersForm({
  control,
  showAll,
  setShowAll,
  defaultSearchValues,
}: {
  showAll: boolean;
  setShowAll: Dispatch<SetStateAction<boolean>>;
  control: UseFormReturn<FormData, any, FormData>;
  defaultSearchValues?: FormData | undefined;
}) {
  // const CheckboxSetValue = (
  //   state: CheckedState,
  //   value: string,
  //   name: keyof FormData,
  // ) => {
  //   const currentValue = control.watch(name) as string[];

  //   if (state) control.setValue(name, [...(currentValue || []), value]);
  //   else
  //     control.setValue(
  //       name,
  //       (currentValue || []).filter((item) => item !== value),
  //     );
  // };

  // const OnlyNumbers = (event: FormEvent<HTMLInputElement>) => {
  //   const target = event.target as HTMLInputElement;
  //   target.value = target.value.toString().replace(/[^0-9]/g, "");
  // };

  const setArrayType = (
    property: "RentalType" | "PropertyType" | "Amenities" | "Rules",
    checked: boolean,
    number: number,
  ) =>
    !checked
      ? control.setValue(property, [...control.getValues()[property], number])
      : control.setValue(
          property,
          [...control.getValues()[property]].filter((item) => item !== number),
        );

  return (
    <section
      className={cn(
        "flex h-fit grow flex-col gap-5 bg-white px-6 py-[20px]",
        showAll && "grow",
      )}
    >
      <div className="flex flex-col gap-2">
        <h4 className="font-[600] text-secondary">Rental type</h4>
        <div className="flex gap-4">
          <FormCheckbox
            defaultChecked={defaultSearchValues?.RentalType?.includes(0)}
            onChange={(checked) => setArrayType("RentalType", checked, 0)}
          >
            <Handshake size={20} />
            <span className="mt-0.5 text-sm">Rental</span>
          </FormCheckbox>
          <FormCheckbox
            defaultChecked={defaultSearchValues?.RentalType?.includes(1)}
            onChange={(checked) => setArrayType("RentalType", checked, 1)}
          >
            <Users size={20} />
            <span className="mt-0.5 text-sm">Sublet+</span>
          </FormCheckbox>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h4 className="font-[600] text-secondary">Price Range</h4>
        <PriceRange
          defaultMin={defaultSearchValues?.PriceMin}
          defaultMax={defaultSearchValues?.PriceMax}
          onChange={(min, max) => {
            control.setValue("PriceMin", min);
            control.setValue("PriceMax", max);
          }}
        />
      </div>

      <div className="flex gap-4 *:w-full">
        <div className=":w-full flex flex-col gap-2">
          <span className="font-[600] text-secondary">City</span>
          <Input
            placeholder="City"
            {...control.register("Location")}
            defaultValue={defaultSearchValues?.Location}
          />
        </div>

        <div className="relative flex flex-col gap-2">
          <span className="font-[600] text-secondary">Rooms</span>
          <NumberRange
            length={6}
            placeholder="Select rooms"
            defaultPrev={defaultSearchValues?.NumberOfRoomsMin}
            defaultCurrent={defaultSearchValues?.NumberOfRoomsMax}
            onChange={(min, max) => {
              control.setValue("NumberOfRoomsMin", min);
              control.setValue("NumberOfRoomsMax", max);
            }}
          >
            <LampDesk />
          </NumberRange>
        </div>

        <div className="relative flex flex-col gap-2">
          <span className="font-[600] text-secondary">Floor</span>
          <NumberRange
            length={7}
            placeholder="Choose floor"
            defaultPrev={defaultSearchValues?.FloorMin}
            defaultCurrent={defaultSearchValues?.FloorMax}
            onChange={(min, max) => {
              control.setValue("FloorMin", min);
              control.setValue("FloorMax", max);
            }}
          >
            <Building2 />
          </NumberRange>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8">
        <button
          onClick={() => setShowAll((current) => !current)}
          className="flex min-w-[123px] items-center justify-between text-primary md:text-xs lg:text-sm"
        >
          <span className="p-0.5 font-[500]">Show all filters</span>
          <ChevronDown
            className={cn("h-4 w-4 stroke-primary", showAll && "rotate-180")}
          />
        </button>
        <span className="h-[0.5px] w-full bg-[#DFDFDD]" />
      </div>

      {/* ------------------------------All Filters------------------------------ */}

      <div className="flex gap-4 *:w-full">
        <div className="flex flex-col gap-1">
          <h4 className="font-[600] text-secondary">Property Type</h4>
          <div className="flex flex-col gap-2 *:flex *:w-fit *:cursor-pointer *:items-center *:gap-2 *:text-[16px] *:font-[400]">
            <label className="">
              <Checkbox
                tabIndex={!showAll ? -1 : 0}
                defaultChecked={defaultSearchValues?.PropertyType?.includes(0)}
                onCheckedChange={(checked) =>
                  setArrayType("PropertyType", !checked as boolean, 0)
                }
              />
              <span>Apartment</span>
            </label>
            <label>
              <Checkbox
                tabIndex={!showAll ? -1 : 0}
                defaultChecked={defaultSearchValues?.PropertyType?.includes(2)}
                onCheckedChange={(checked) =>
                  setArrayType("PropertyType", !checked as boolean, 2)
                }
              />
              <span>Cottage</span>
            </label>
            <label>
              <Checkbox
                tabIndex={!showAll ? -1 : 0}
                defaultChecked={defaultSearchValues?.PropertyType?.includes(3)}
                onCheckedChange={(checked) =>
                  setArrayType("PropertyType", !checked as boolean, 3)
                }
              />
              <span>Duplex</span>
            </label>
            <label>
              <Checkbox
                tabIndex={!showAll ? -1 : 0}
                defaultChecked={defaultSearchValues?.PropertyType?.includes(1)}
                onCheckedChange={(checked) =>
                  setArrayType("PropertyType", !checked as boolean, 1)
                }
              />
              <span>House</span>
            </label>
            <label>
              <Checkbox
                tabIndex={!showAll ? -1 : 0}
                defaultChecked={defaultSearchValues?.PropertyType?.includes(4)}
                onCheckedChange={(checked) =>
                  setArrayType("PropertyType", !checked as boolean, 4)
                }
              />
              <span>Condo</span>
            </label>
          </div>
        </div>
      </div>

      {/* <div className="flex gap-4 *:w-full">
        <div className="flex flex-col gap-1">
          <h4 className="font-[600] text-secondary">Landlords</h4>
          <div className="flex flex-col gap-2 *:flex *:w-fit *:cursor-pointer *:items-center *:gap-2 *:text-[16px] *:font-[400]">
            <label>
              <Checkbox />
              <span>All</span>
            </label>
            <label>
              <Checkbox />
              <span>Owners</span>
            </label>
            <label>
              <Checkbox />
              <span>Agents</span>
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <h4 className="font-[600] text-secondary">Floor</h4>
          <div className="flex flex-col gap-2 *:flex *:w-fit *:cursor-pointer *:items-center *:gap-2 *:text-[16px] *:font-[400]">
            <label>
              <Checkbox />
              <span className="flex items-end gap-1">
                Low floors
                <span className="translate-y-[1px] text-[10px]">(1st–3rd)</span>
              </span>
            </label>
            <label>
              <Checkbox />
              <span className="flex items-end gap-1">
                Middle floors
                <span className="translate-y-[1px] text-[10px]">(4th–6th)</span>
              </span>
            </label>
            <label>
              <Checkbox />
              <span className="flex items-end gap-1">
                High floors
                <span className="translate-y-[1px] text-[10px]">(7th+)</span>
              </span>
            </label>
          </div>
        </div>
      </div> */}

      <div className="flex flex-col gap-2">
        <h4 className="font-[600] text-secondary">Date of Entry/leaving</h4>
        <FromToDatePicker
          tabIndex={!showAll ? -1 : 0}
          onChange={(CheckInDate, CheckOutDate) => {
            control.setValue("CheckInDate", CheckInDate ? CheckInDate : null);
            control.setValue(
              "CheckOutDate",
              CheckOutDate ? CheckOutDate : null,
            );
          }}
          second_placeholder="Leaving"
          first_placeholder="Entry"
        />
      </div>

      <div className="flex flex-col gap-2">
        <h4 className="font-[600] text-secondary">Amenities</h4>
        <div className="flex flex-wrap gap-4">
          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={defaultSearchValues?.Amenities?.includes(6)}
            onChange={(checked) => setArrayType("Amenities", checked, 6)}
          >
            <AirVent size={20} />
            <span className="mt-0.5 text-sm">AC</span>
          </FormCheckbox>

          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={defaultSearchValues?.Amenities?.includes(1)}
            onChange={(checked) => setArrayType("Amenities", checked, 1)}
          >
            <ParkingSquare size={20} />
            <span className="mt-0.5 text-sm">Parking</span>
          </FormCheckbox>

          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={defaultSearchValues?.Amenities?.includes(3)}
            onChange={(checked) => setArrayType("Amenities", checked, 3)}
          >
            <Store size={20} />
            <span className="mt-0.5 text-sm">Roof access</span>
          </FormCheckbox>

          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={defaultSearchValues?.Amenities?.includes(2)}
            onChange={(checked) => setArrayType("Amenities", checked, 2)}
          >
            <ArrowUpDown size={20} />
            <span className="mt-0.5 text-sm">Elevator</span>
          </FormCheckbox>

          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={defaultSearchValues?.Amenities?.includes(0)}
            onChange={(checked) => setArrayType("Amenities", checked, 0)}
          >
            <DoorOpen size={20} />
            <span className="mt-0.5 text-sm">Balcony</span>
          </FormCheckbox>

          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={defaultSearchValues?.Amenities?.includes(4)}
            onChange={(checked) => setArrayType("Amenities", checked, 4)}
          >
            <Dumbbell size={20} />
            <span className="mt-0.5 text-sm">Gym</span>
          </FormCheckbox>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h4 className="font-[600] text-secondary">Additional Conditions</h4>
        <div className="flex flex-wrap gap-4">
          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={defaultSearchValues?.Guarantor}
            onChange={(checked) => control.setValue("Guarantor", !checked)}
          >
            <UserCheck size={20} />
            <span className="mt-0.5 text-sm">Guarantor</span>
          </FormCheckbox>

          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={Boolean(defaultSearchValues?.AgentsInvolved)}
            onChange={(checked) =>
              control.setValue("AgentsInvolved", Number(!checked))
            }
          >
            <BriefcaseBusiness size={20} />
            <span className="mt-0.5 text-sm">Agent Involved</span>
          </FormCheckbox>

          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={defaultSearchValues?.Furnished}
            onChange={(checked) => control.setValue("Furnished", !checked)}
          >
            <Armchair size={20} />
            <span className="mt-0.5 text-sm">Furnished</span>
          </FormCheckbox>

          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={Boolean(defaultSearchValues?.Shelter?.length)}
            onChange={(checked) =>
              control.setValue("Shelter", !checked ? [0, 1, 2] : [])
            }
          >
            <Vault size={20} />
            <span className="mt-0.5 text-sm">Shelter</span>
          </FormCheckbox>

          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={Boolean(
              defaultSearchValues?.UtilitiesCovered?.length,
            )}
            onChange={(checked) =>
              control.setValue("UtilitiesCovered", !checked ? [0, 1, 2, 3] : [])
            }
          >
            <HandCoins size={20} />
            <span className="mt-0.5 text-sm">All bills included</span>
          </FormCheckbox>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h4 className="font-[600] text-secondary">Rules</h4>
        <div className="flex flex-wrap gap-4">
          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={defaultSearchValues?.Rules?.includes(0)}
            onChange={(checked) => setArrayType("Rules", checked, 0)}
          >
            <Squirrel size={20} />
            <span className="mt-0.5 text-sm">Pets friendly</span>
          </FormCheckbox>

          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={defaultSearchValues?.Rules?.includes(1)}
            onChange={(checked) => setArrayType("Rules", checked, 1)}
          >
            <CigaretteOff size={20} />
            <span className="mt-0.5 text-sm">No smoking</span>
          </FormCheckbox>
          <FormCheckbox
            tabIndex={!showAll ? -1 : 0}
            defaultChecked={defaultSearchValues?.Rules?.includes(2)}
            onChange={(checked) => setArrayType("Rules", checked, 2)}
          >
            <PartyPopper size={20} />
            <span className="mt-0.5 text-sm">Party friendly</span>
          </FormCheckbox>
        </div>
      </div>
    </section>
  );
}
