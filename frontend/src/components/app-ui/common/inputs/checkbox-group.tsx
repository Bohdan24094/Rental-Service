import useMountEffect from "@/lib/hooks/useMountEffect";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import {
  Children,
  cloneElement,
  Dispatch,
  isValidElement,
  ReactNode,
  SetStateAction,
  useEffect,
  useState,
} from "react";

function CheckboxItem({
  value,
  requered,
  children,
  onChange,
  className,
  defaultActive,
  selected_value,
  onBooleanChange,
  setSelectedValue,
}: {
  value: string;
  children?: ReactNode;
  selected_value?: string;
  className?: string | undefined;
  requered?: boolean | undefined;
  setSelectedValue?: Dispatch<any>;
  defaultActive?: boolean | undefined;
  onChange?: Dispatch<SetStateAction<any>>;
  onBooleanChange?: Dispatch<SetStateAction<boolean>>;
}) {
  const [active, setActive] = useState(defaultActive ?? false);

  useMountEffect(() => {
    onChange &&
      onChange((current: Array<string>) => {
        if (current.findIndex((item) => item === value) === -1)
          return [...current, value];
        else return current.filter((item) => item !== value);
      });

    onBooleanChange && onBooleanChange(active);
  }, [active]);

  if (setSelectedValue) {
    return (
      <button
        type="button"
        onClick={() => {
          if (requered) setSelectedValue(value);
          else
            selected_value !== value
              ? setSelectedValue(value)
              : setSelectedValue(null);
        }}
        className={cn(
          "flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-input bg-background px-[14px] py-[6px] font-[500] transition-all *:font-[500] md:text-xs lg:text-sm lg:*:text-sm",
          selected_value === value && "bg-secondary text-white *:text-white",
          className,
        )}
      >
        {children}
        <Check
          size={16}
          className={cn(
            "opacity-0 transition-all",
            selected_value === value && "opacity-100",
          )}
        />
      </button>
    );
  } else {
    return (
      <button
        type="button"
        onClick={() => setActive((current) => !current)}
        className={cn(
          "flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-input bg-background px-[14px] py-[6px] font-[500] transition-all *:font-[500] md:text-xs md:*:text-xs lg:text-sm lg:*:text-sm",
          active && "bg-secondary text-white *:text-white",
          className,
        )}
      >
        {children}
        <Check
          size={16}
          className={cn("opacity-0 transition-all", active && "opacity-100")}
        />
      </button>
    );
  }
}

function CheckboxGroup({
  requered,
  children,
  onChange,
  className,
  defaultValue,
}: {
  onChange?: Dispatch<SetStateAction<any>>;
  className?: string | undefined;
  requered?: boolean | undefined;
  children?: ReactNode | ReactNode[];
  defaultValue?: any;
}) {
  const [selected_value, setSelectedValue] = useState<any>(defaultValue);
  useEffect(() => {
    onChange && onChange(selected_value), [selected_value];
  });

  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      {Array.isArray(children)
        ? Children.map(children, (child) => {
            if (isValidElement(child)) {
              return typeof child.type === "function" &&
                child.type.name === "CheckboxItem"
                ? cloneElement(child as JSX.Element, {
                    requered: requered,
                    selected_value: selected_value,
                    setSelectedValue: setSelectedValue,
                    ...child.props,
                  })
                : cloneElement(child as JSX.Element);
            } else return <>{child}</>;
          })
        : children}
    </div>
  );
}

export { CheckboxGroup, CheckboxItem };
