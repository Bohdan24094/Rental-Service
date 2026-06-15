import { cn } from "@/lib/utils";
import { ReactNode, useState } from "react";

export default function FormCheckbox({
  children,
  onChange,
  tabIndex,
  defaultChecked = false,
}: {
  tabIndex?: number;
  children: ReactNode;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <button
      tabIndex={tabIndex}
      onClick={() => {
        setChecked((current) => !current);
        onChange && onChange(checked);
      }}
      className={cn(
        "flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-input px-4 py-2 text-sm font-[500] text-muted-foreground transition-all",
        checked &&
          "border-primary bg-primary-foreground text-primary-background",
      )}
    >
      {children}
    </button>
  );
}
