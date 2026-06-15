import { Checkbox } from "@/components/ui/checkbox";
import { CheckedState } from "@radix-ui/react-checkbox";
import { useState } from "react";

export default function ChoiceBetweenYesNo() {
  const [no, setNo] = useState<CheckedState>(false);
  const [yes, setYes] = useState<CheckedState>(false);

  return (
    <div className="flex flex-col gap-2 *:flex *:w-fit *:cursor-pointer *:items-center *:gap-2 *:text-[16px] *:font-[400]">
      <label>
        <Checkbox
          onCheckedChange={(state) => {
            no && setNo(!state);
            setYes(state);
          }}
          checked={yes}
        />
        <span>Yes</span>
      </label>
      <label>
        <Checkbox
          onCheckedChange={(state) => {
            yes && setYes(!state);
            setNo(state);
          }}
          checked={no}
        />
        <span>No</span>
      </label>
    </div>
  );
}
