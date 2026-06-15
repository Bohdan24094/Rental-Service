import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Check, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import React, { Dispatch, ReactNode, useEffect, useState } from "react";

const RoomsList = [
  "Bedroom",
  "Living room",
  "Kitchen",
  "Tech room",
  "Dining Room",
  "Bathroom",
  "Toilet",
];

const DropdownMenuCheckboxItemCounter = ({
  value,
  children,
  selectedRooms,
  setSelectedRooms,
}: {
  value: string;
  children?: ReactNode;
  setSelectedRooms: Dispatch<any>;
  selectedRooms: Record<string, number>;
}) => {
  const [checked, setChecked] = useState(selectedRooms[value] !== 0);
  const [counter, setCounter] = useState<number>(selectedRooms[value] || 0);

  useEffect(() => {
    counter === 0 && setChecked(false);
    setSelectedRooms((current: object) => {
      (current as any)[value] = counter;
      return JSON.parse(JSON.stringify(current));
    });
  }, [counter]);

  return (
    <DropdownMenuCheckboxItem
      checked={checked}
      onClick={(e) => {
        e.preventDefault();
        if (counter === 1) {
          setCounter(0);
          setChecked(false);
        } else if (!checked) {
          setCounter(1);
          setChecked(true);
        }
      }}
    >
      <span
        className={cn(
          "flex w-2/3 items-center justify-between md:*:text-xs lg:*:text-base",
          !checked && "opacity-60",
        )}
      >
        <div className="min-w-24">{value}</div>
        <div className="flex min-w-16 items-center justify-between *:stroke-secondary odd:*:cursor-pointer">
          <ChevronLeft
            size={20}
            onClick={(e) => {
              e.stopPropagation();
              counter > 0 && setCounter((current) => current - 1);
            }}
            className="md:h-4 lg:h-[20px]"
          />
          <span>{counter}</span>
          <ChevronRight
            size={20}
            onClick={(e) => {
              setChecked(true);
              e.stopPropagation();
              setCounter((current) => current + 1);
            }}
            className="md:h-4 lg:h-[20px]"
          />
        </div>
      </span>
    </DropdownMenuCheckboxItem>
  );
};

export default function RoomsDropdownMenu({
  selectedRooms,
  setSelectedRooms,
}: {
  selectedRooms: Record<string, number>;
  setSelectedRooms: Dispatch<Record<string, number>>;
}) {
  const selected = Object.values(selectedRooms).filter(
    (item) => item !== 0,
  ).length;

  useEffect(
    () =>
      setSelectedRooms(
        RoomsList.reduce(
          (accumulator, currentValue) => ({
            ...accumulator,
            [currentValue]: 0,
          }),
          {},
        ),
      ),
    [],
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="w-full" asChild>
        <Button className="justify-between border border-input bg-background px-3 py-2 text-black hover:bg-background md:h-8 md:text-xs lg:h-10 lg:text-base">
          Select rooms types
          {selected ? <Check /> : <Plus />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="dropdown-content-width-full p-0">
        <div className="scroll-bar !max-h-[184px] overflow-y-scroll *:m-0 *:cursor-pointer *:justify-between *:rounded-none *:transition-all odd:*:px-3 odd:*:py-2 hover:*:odd:!bg-white hover:*:odd:brightness-95">
          {RoomsList.map((item, index) => (
            <React.Fragment key={`rooms-${item}`}>
              <DropdownMenuCheckboxItemCounter
                value={item}
                selectedRooms={selectedRooms}
                setSelectedRooms={setSelectedRooms}
              ></DropdownMenuCheckboxItemCounter>
              {index + 1 < RoomsList.length && <DropdownMenuSeparator />}
            </React.Fragment>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
