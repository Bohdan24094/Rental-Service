"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import arabic from "@/images/arabic.png";
import english from "@/images/english.png";
import hebrew from "@/images/hebrew.png";
import russian from "@/images/russian.webp";
import { Language } from "@/lib/enums/Language";
import { cn } from "@/lib/utils";
import check_mark from "@/svg/check-mark.svg";
import { ChevronDown, Earth, Globe2 } from "lucide-react";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";
import { useState } from "react";

const CustomDropdownMenuRadioItem = ({
  value,
  language,
}: {
  value: string;
  language: number;
}) => {
  return (
    <DropdownMenuRadioItem
      value={value}
      className="h-[39px]"
      onSelect={(e) => e.preventDefault()}
    >
      <span className="font-[400] md:text-xs lg:text-sm">
        {Language[Number(value)]}
      </span>
      <div
        className={cn(
          "ml-1.5 mt-0.5 flex h-3 w-3 items-center justify-center rounded-[4px] bg-button-checkbox",
          language === Number(value) && "bg-primary-foreground",
        )}
      >
        {language === Number(value) ? (
          <Image
            alt=""
            width={0}
            height={0}
            className="object-cover"
            src={check_mark}
          />
        ) : null}
      </div>
    </DropdownMenuRadioItem>
  );
};

export default function LanguagePicker() {
  const [language, setLanguage] = useState(0);
  const [open, setOpen] = useState<boolean>(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="mr-5 min-w-[110px] max-w-[110px] items-center gap-2 rounded-full border border-[#DFDFDD] bg-white font-[400] transition-all duration-300 hover:brightness-90 md:h-9 md:text-xs lg:h-10 lg:text-sm"
        >
          <Globe2 className="h-full" />
          {Language[Number(language)].slice(0, 3)}
          <ChevronDown
            stroke="#ACACAC"
            className={cn(open && "rotate-180", "ml-1.5 mt-0.5")}
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-[110px] max-w-[110px] rounded-[20px] p-0">
        <DropdownMenuRadioGroup
          value={language.toString()}
          onValueChange={(value) => setLanguage(Number(value))}
          className="*:items-center *:justify-between *:px-4"
        >
          <CustomDropdownMenuRadioItem language={language} value="0" />
          <DropdownMenuSeparator className="m-0" />
          <CustomDropdownMenuRadioItem language={language} value="1" />
          <DropdownMenuSeparator className="m-0" />
          <CustomDropdownMenuRadioItem language={language} value="2" />
          <DropdownMenuSeparator className="m-0" />
          <CustomDropdownMenuRadioItem language={language} value="3" />
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
