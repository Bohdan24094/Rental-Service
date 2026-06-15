import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ReasonSelect() {
  return (
    <Select>
      <SelectTrigger className="w-full rounded-full border-none bg-[#ECEDF1]">
        <SelectValue placeholder="Choose a reason" />
      </SelectTrigger>
      <SelectContent className="rounded-3xl">
        <SelectGroup className="py-5 *:justify-between">
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="blueberry">Blueberry</SelectItem>
          <SelectItem value="grapes">Grapes</SelectItem>
          <SelectItem value="pineapple">Pineapple</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
