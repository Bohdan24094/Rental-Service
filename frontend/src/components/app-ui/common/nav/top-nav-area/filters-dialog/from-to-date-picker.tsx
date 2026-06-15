import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function FromToDatePicker({
  onChange,
  tabIndex,
  first_placeholder,
  second_placeholder,
}: {
  tabIndex?: number;
  onChange?: (
    CheckInDate: Date | undefined,
    CheckOutDate: Date | undefined,
  ) => void;
  first_placeholder?: string | undefined;
  second_placeholder?: string | undefined;
}) {
  const [toDate, setToDate] = React.useState<Date>();
  const [fromDate, setFromDate] = React.useState<Date>();

  React.useEffect(
    () => onChange && onChange(fromDate, toDate),
    [toDate, fromDate],
  );

  return (
    <div className="flex gap-4 *:w-full">
      <Popover>
        <PopoverTrigger tabIndex={tabIndex} asChild>
          <Button
            variant={"outline"}
            className={cn(
              "w-[280px] justify-start text-left font-normal",
              !fromDate && "text-muted-foreground",
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {fromDate ? (
              <span className="mt-[3px]">{format(fromDate, "PPP")}</span>
            ) : (
              <span className="mt-[3px]">
                {first_placeholder ? first_placeholder : "Pick a date"}
              </span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="pointer-events-auto w-auto p-0">
          <Calendar
            mode="single"
            selected={fromDate}
            onSelect={setFromDate}
            disabled={(date) =>
              fromDate && toDate
                ? date > toDate || date < new Date("1900-01-01")
                : false
            }
            initialFocus
          />
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger tabIndex={tabIndex} asChild>
          <Button
            variant={"outline"}
            className={cn(
              "w-[280px] justify-start text-left font-normal",
              !toDate && "text-muted-foreground",
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {toDate ? (
              <span className="mt-[3px]">{format(toDate, "PPP")}</span>
            ) : (
              <span className="mt-[3px]">
                {second_placeholder ? second_placeholder : "Pick a date"}
              </span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="pointer-events-auto w-auto p-0">
          <Calendar
            mode="single"
            selected={toDate}
            onSelect={setToDate}
            disabled={(date) =>
              fromDate && toDate
                ? date < fromDate || date < new Date("1900-01-01")
                : false
            }
            initialFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
