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

export default function DatePicker({
  dir = "ltr",
  onChange,
  disabled,
  className,
  placeholder,
  defaultValue,
}: {
  dir?: "rtl" | "ltr";
  disabled?: boolean;
  className?: string | undefined;
  placeholder?: string | undefined;
  defaultValue?: Date | undefined;
  onChange?: React.Dispatch<React.SetStateAction<any>>;
}) {
  const [date, setDate] = React.useState<Date | undefined>(defaultValue);
  React.useEffect(() => {
    onChange && onChange(date?.toUTCString());
  }, [date]);

  return (
    <Popover>
      <PopoverTrigger disabled={disabled} asChild>
        <Button
          variant={"outline"}
          className={cn(
            "w-[280px] justify-start text-left font-normal disabled:opacity-100 md:h-8 lg:h-10",
            dir === "rtl" && "flex-row-reverse justify-between",
            !date && "text-muted-foreground",
            className,
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {date ? (
            <span>{format(date, "dd.MM.yyyy")}</span>
          ) : (
            <span className="md:text-xs lg:md:text-xs lg:text-sm">
              {placeholder ? placeholder : "Pick a date"}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          disabled={(date) =>
            date < new Date(new Date().setDate(new Date().getDate() - 1)) ||
            date < new Date("1900-01-01")
          }
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}
