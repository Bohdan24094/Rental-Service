import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { ReactNode, useEffect, useState } from "react";

export function NumberRange({
  length,
  children,
  onChange,
  placeholder,
  defaultPrev,
  defaultCurrent,
}: {
  length: number;
  children?: ReactNode;
  placeholder?: string;
  defaultPrev?: number;
  defaultCurrent?: number;
  onChange?: (min: number, max: number) => void;
}) {
  const [prev, setPrev] = useState(0);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);

  const setRange = (value: number) => {
    if (value === current && value === prev) {
      setCurrent(0);
      setPrev(0);
    } else {
      Boolean(current) ? setPrev(current) : setPrev(value);
      setCurrent(value);
    }
  };

  useEffect(() => {
    if (defaultPrev && defaultCurrent) {
      const max =
        Number(defaultCurrent) > length ? length : Number(defaultCurrent);

      Boolean(Number(defaultPrev))
        ? setPrev(Number(defaultPrev) ?? 0)
        : setPrev(max ?? 0);
      setCurrent(max ?? 0);
    }
  }, []);

  const isFirst = (index: number) => index === [prev, current].sort().at(0);

  const inRange = (index: number) =>
    index === [prev, current, index].sort().at(1);

  const isLast = (index: number) => index === [prev, current].sort().at(1);

  const sorted = [prev, current].sort();

  useEffect(() => {
    const sorted = [prev, current].sort();
    onChange &&
      onChange(
        sorted.at(0) || 0,
        sorted.at(1) === length ? 100 : sorted.at(1) || 0,
      );
  }, [current, prev]);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger tabIndex={0} asChild>
        <Button
          variant="outline"
          className={cn(
            "justify-start",
            !Boolean(current) &&
              "text-muted-foreground hover:text-muted-foreground",
          )}
        >
          {children}
          {Boolean(current)
            ? sorted.at(0) === sorted.at(1)
              ? `${current}${current === length ? "+" : ""}`
              : `${sorted.at(0)} - ${sorted.at(1)}${sorted.at(1) === length ? "+" : ""}`
            : placeholder}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-[168px]" align="start">
        {Array.from({ length: length }).map((_, index) => (
          <DropdownMenuItem
            key={`room-range-${index}`}
            className={cn(
              inRange(index + 1) &&
                "rounded-none !bg-primary-foreground !text-primary-background hover:brightness-90",
              isFirst(index + 1) &&
                "rounded-t-sm !bg-primary font-[500] !text-white",
              isLast(index + 1) &&
                "rounded-b-sm !bg-primary font-[500] !text-white",
              "justify-center py-1 transition-all",
            )}
            onClick={(e) => {
              setRange(index + 1);
              e.stopPropagation();
              e.preventDefault();
            }}
          >
            <span
              className={cn(
                "mt-0.5 w-fit text-center",
                index + 1 < length && "mr-[1px]",
              )}
            >
              {index + 1 < length ? index + 1 : `${index + 1}+`}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
