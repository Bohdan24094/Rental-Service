import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { CalendarCheck, SortDesc } from "lucide-react";
import { HTMLAttributes } from "react";

export default function FavoritesNav({
  onValueChange,
  ...rest
}: {
  onValueChange?: (value: string) => void;
} & HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      className={cn(
        "sticky top-0 z-10 flex items-center justify-between rounded-3xl bg-white p-6 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05),_0px_62px_62px_0px_rgba(0,_0,_0,_0.04),_0px_139px_83px_0px_rgba(0,_0,_0,_0.03),0_-60px_12px_50px_#f5f5f5]",
        rest.className,
      )}
    >
      <b className="font-[600] text-secondary md:text-[26px] lg:text-[32px]">
        Favorites
      </b>

      <Select onValueChange={onValueChange}>
        <SelectTrigger className="w-[230px] rounded-lg border-none bg-button">
          <SelectValue placeholder="Rental type" />
        </SelectTrigger>
        <SelectContent className="rounded-lg">
          <SelectGroup className="rounded-lg *:justify-between">
            <SelectItem value="1">
              <span className="flex items-center gap-1">
                <SortDesc size={18} /> First, the recent
              </span>
            </SelectItem>
            <SelectItem value="2">
              <span className="flex items-center gap-1">
                <CalendarCheck size={16} /> Relevant
              </span>
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
