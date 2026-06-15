"use client";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import CurrencyInput from "react-currency-input-field";
import MultiRangeSlider from "../multiRangeSlider";

export default function PriceSelect({
  onClose,
  onChange,
  defaultMin = 0,
  defaultMax = 20_000,
}: {
  defaultMin?: number;
  defaultMax?: number;
  onClose?: (min: number, max: number) => void;
  onChange?: (min: number, max: number) => void;
}) {
  const [minValue, setMinValue] = useState(defaultMin);
  const [maxValue, setMaxValue] = useState(defaultMax);

  const handler = ({ min, max }: { min: number; max: number }) => {
    onChange && onChange(min, max);
    setMinValue(min);
    setMaxValue(max);
  };

  return (
    <Select
      onOpenChange={(open) => !open && onClose && onClose(minValue, maxValue)}
    >
      <SelectTrigger className="w-full rounded-lg border-none bg-white text-start">
        <SelectValue
          placeholder={`${minValue.toLocaleString()}-${maxValue.toLocaleString()}₪`}
        />
      </SelectTrigger>
      <SelectContent className="rounded-lg p-3 *:p-0 md:w-[368.88px] lg:w-[372.88px]">
        <div className="flex items-center gap-4">
          <CurrencyInput
            suffix={"₪"}
            value={minValue}
            decimalsLimit={2}
            placeholder="From ₪"
            defaultValue={defaultMin}
            onValueChange={(value) => {
              setMinValue(Number(value) || 0);
            }}
            className="pointer-events-none flex w-full rounded-md border border-input bg-background px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:h-8 md:text-xs lg:h-10 lg:text-sm"
          />
          <span>-</span>
          <CurrencyInput
            suffix={"₪"}
            decimalsLimit={2}
            placeholder="To ₪"
            value={maxValue}
            defaultValue={defaultMax}
            onValueChange={(value) => {
              setMaxValue(Number(value) || 0);
            }}
            className="pointer-events-none flex w-full rounded-md border border-input bg-background px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:h-8 md:text-xs lg:h-10 lg:text-sm"
          />
        </div>

        <div className="relative flex justify-center [&>*]:!w-full">
          <MultiRangeSlider
            min={0}
            step={100}
            max={20_000}
            onChange={handler}
            defaultMin={defaultMin}
            defaultMax={defaultMax}
          />
        </div>
      </SelectContent>
    </Select>
  );
}
