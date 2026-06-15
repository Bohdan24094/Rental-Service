import MultiRangeSlider from "@/components/app-ui/common/multiRangeSlider";
import { useState } from "react";
import CurrencyInput from "react-currency-input-field";

export default function PriceRange({
  onChange,
  defaultMin = 0,
  defaultMax = 20_000,
}: {
  defaultMin?: number;
  defaultMax?: number;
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
    <div className="flex flex-col rounded-lg border border-input p-3 *:w-full">
      <div className="flex items-center gap-4">
        <CurrencyInput
          inert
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
          inert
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
    </div>
  );
}
