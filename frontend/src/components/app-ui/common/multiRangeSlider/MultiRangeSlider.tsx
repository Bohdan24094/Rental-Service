import React, { useCallback, useEffect, useState, useRef } from "react";
import PropTypes, { number } from "prop-types";
import "./multiRangeSlider.css";
import { cn } from "@/lib/utils";

export type MultiRangeSliderProps = {
  min: number;
  max: number;
  step?: number;
  defaultMin?: number;
  defaultMax?: number;
  onChange: ({ min, max }: { min: number; max: number }) => any;
};

const MultiRangeSlider = ({
  min,
  max,
  step,
  onChange,
  defaultMin,
  defaultMax,
}: MultiRangeSliderProps) => {
  const [minVal, setMinVal] = useState(min);
  const [maxVal, setMaxVal] = useState(max);
  const minValRef = useRef<HTMLInputElement>(null);
  const maxValRef = useRef<HTMLInputElement>(null);
  const range = useRef<HTMLDivElement>(null);
  const mount = useRef(false);

  // Convert to percentage
  const getPercent = useCallback(
    (value: number) => Math.round(((value - min) / (max - min)) * 100),
    [min, max],
  );

  // Set width of the range to decrease from the left side
  useEffect(() => {
    if (maxValRef.current) {
      const minPercent = getPercent(minVal);
      const maxPercent = getPercent(+maxValRef.current.value); // Preceding with '+' converts the value from type string to type number

      if (range.current) {
        range.current.style.left = `${minPercent}%`;
        range.current.style.width = `${maxPercent - minPercent}%`;
      }
    }
  }, [minVal, getPercent]);

  // Set width of the range to decrease from the right side
  useEffect(() => {
    if (minValRef.current) {
      const minPercent = getPercent(+minValRef.current.value);
      const maxPercent = getPercent(maxVal);

      if (range.current) {
        range.current.style.width = `${maxPercent - minPercent}%`;
      }
    }
  }, [maxVal, getPercent]);

  // Get min and max values when their state changes
  useEffect(() => {
    if (mount.current) onChange({ min: minVal, max: maxVal });
    else mount.current = true;
  }, [minVal, maxVal, onChange]);

  useEffect(() => {
    if (maxValRef.current && minValRef.current) {
      maxValRef.current.value = defaultMax?.toString() || maxVal.toString();
      minValRef.current.value = defaultMin?.toString() || minVal.toString();

      const minPercent = getPercent(defaultMin || +minValRef.current.value);
      const maxPercent = getPercent(defaultMax || +maxValRef.current.value); // Preceding with '+' converts the value from type string to type number

      if (range.current) {
        range.current.style.left = `${minPercent}%`;
        range.current.style.width = `${maxPercent - minPercent}%`;
      }

      setMinVal(Number(defaultMin ?? min));
      setMaxVal(Number(defaultMax ?? max));
    }
  }, []);

  return (
    <div className="container">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        ref={minValRef}
        defaultValue={minVal}
        onChange={(event) => {
          const value = Math.min(+event.target.value, maxVal - 1);
          event.target.value = value.toString();
          setMinVal(value);
        }}
        className={cn("thumb thumb--zindex-3", {
          "thumb--zindex-5": minVal > max - 100,
        })}
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        ref={maxValRef}
        defaultValue={maxVal}
        onChange={(event) => {
          const value = Math.max(+event.target.value, minVal + 1);
          event.target.value = value.toString();
          setMaxVal(value);
        }}
        className="thumb thumb--zindex-4"
      />

      <div className="slider">
        <div className="slider__track" />
        <div ref={range} className="slider__range" />
        {/* <div className="slider__left-value">{minVal}</div>
        <div className="slider__right-value">{maxVal}</div> */}
      </div>
    </div>
  );
};

MultiRangeSlider.propTypes = {
  min: PropTypes.number.isRequired,
  max: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default MultiRangeSlider;
