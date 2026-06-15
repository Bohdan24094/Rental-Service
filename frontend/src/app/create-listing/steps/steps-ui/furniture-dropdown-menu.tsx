import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Check, Plus } from "lucide-react";
import React, { Dispatch, ReactNode, useEffect, useState } from "react";

const FurnitureList = [
  "Sofa",
  "Armchair",
  "Dining Table",
  "Dining Chairs",
  "Bed",
  "Nightstand",
  "Wardrobe/Closet",
  "Dresser",
];

const DropdownMenuCheckboxItemCounter = ({
  value,
  selectedFurniture,
  setSelectedFurniture,
}: {
  value: string;
  setSelectedFurniture: Dispatch<any>;
  selectedFurniture: Record<string, boolean>;
}) => {
  const [checked, setChecked] = useState(selectedFurniture[value]);

  useEffect(() => {
    setSelectedFurniture((current: object) => {
      (current as any)[value] = checked;
      return JSON.parse(JSON.stringify(current));
    });
  }, [checked]);

  return (
    <DropdownMenuCheckboxItem
      checked={checked}
      onClick={(e) => {
        e.preventDefault();
        setChecked((current) => !current);
      }}
    >
      <span
        className={cn(
          "flex w-2/3 items-center justify-between md:text-xs lg:text-sm",
          !checked && "opacity-60",
        )}
      >
        {value}
      </span>
    </DropdownMenuCheckboxItem>
  );
};

export default function FurnitureDropdownMenu({
  selectedFurniture,
  setSelectedFurniture,
}: {
  selectedFurniture: Record<string, boolean>;
  setSelectedFurniture: Dispatch<Record<string, boolean>>;
}) {
  const selected = Object.values(selectedFurniture).filter(
    (item) => item,
  ).length;

  useEffect(
    () =>
      setSelectedFurniture(
        FurnitureList.reduce(
          (accumulator, currentValue) => ({
            ...accumulator,
            [currentValue]: false,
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
          Сhoose furniture from the list
          {selected ? <Check /> : <Plus />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="dropdown-content-width-full p-0">
        <div className="scroll-bar !max-h-[184px] overflow-y-scroll *:m-0 *:cursor-pointer *:justify-between *:rounded-none *:transition-all odd:*:px-3 odd:*:py-2 hover:*:odd:!bg-white hover:*:odd:brightness-95">
          {FurnitureList.map((item, index) => (
            <React.Fragment key={`rooms-${item}`}>
              <DropdownMenuCheckboxItemCounter
                value={item}
                selectedFurniture={selectedFurniture}
                setSelectedFurniture={setSelectedFurniture}
              ></DropdownMenuCheckboxItemCounter>
              {index + 1 < FurnitureList.length && <DropdownMenuSeparator />}
            </React.Fragment>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
