import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

export default function NotificationSettingsCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Card className="flex flex-row gap-8 border-none !pr-0 shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D,0px_139px_83px_0px_#00000008,0px_246px_99px_0px_#00000003]">
      <span className="flex w-full max-w-[60%] flex-col gap-4">
        <CardTitle className="font-[600] md:text-base lg:text-lg">
          {title}
        </CardTitle>
        <CardDescription className="font-[400] tracking-wider md:text-sm lg:text-base">
          {description}
        </CardDescription>
      </span>

      <CardContent className="flex w-full !min-w-[40%] flex-col p-0 *:flex *:items-center *:justify-between *:font-[400] md:gap-3 md:*:text-sm lg:gap-4 lg:*:text-base">
        <div className="pr-8">
          <span>Push</span>
          <Switch />
        </div>
        <div className="h-[1px] w-full bg-gradient-to-r from-white to-button to-[50%]" />
        <div className="pr-8">
          <span>Email</span>
          <Switch />
        </div>
        <div className="h-[1px] w-full bg-gradient-to-r from-white to-button to-[50%]" />
        <div className="pr-8">
          <span>SMS</span>
          <Switch />
        </div>
      </CardContent>
    </Card>
  );
}
