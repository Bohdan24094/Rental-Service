import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";

export default function SecurityAndPrivacyCard({
  title,
  icon,
  backgroundImage,
}: {
  title: string;
  icon: string | StaticImport;
  backgroundImage: string | StaticImport;
}) {
  return (
    <Card className="relative flex max-h-60 min-h-60 flex-col justify-between overflow-hidden rounded-3xl border-none">
      <CardHeader className="p-0">
        <CardTitle className="flex items-center gap-2 !text-[17px] font-[600] text-secondary md:text-base lg:text-lg">
          <Image src={icon} alt="" />
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <Image
        alt=""
        src={backgroundImage}
        className="absolute bottom-0 right-0"
      />
      <CardFooter className="p-0">
        <PrimaryButton className="h-[33px] min-w-[71px] rounded-lg px-[16px] py-[6px] font-[500] text-white transition-all hover:bg-primary-background md:text-xs lg:text-sm">
          Show
        </PrimaryButton>
      </CardFooter>
    </Card>
  );
}
