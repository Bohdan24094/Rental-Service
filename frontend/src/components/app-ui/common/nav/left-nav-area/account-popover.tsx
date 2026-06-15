import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Popover, PopoverContent } from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { useStore } from "@/lib/store";
import { PopoverTrigger } from "@radix-ui/react-popover";
import { ImageOff } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

export default function AccountPopover() {
  const router = useRouter();
  const pathname = usePathname();
  const { setSettingsPage } = useStore();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="absolute bottom-5 left-[15px] flex h-[50px] w-[50px] cursor-pointer items-center justify-center rounded-full bg-gray-100 shadow-[0_0_8px_0] shadow-black/30">
          <ImageOff className="text-gray-400" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="absolute bottom-3 left-8 w-56 p-0">
        <Command>
          <div className="flex gap-2 p-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-gray-100">
              <ImageOff size={26} className="text-gray-400" />
            </div>
            <div className="flex grow flex-col justify-center gap-2 *:rounded-sm">
              <Skeleton className="bg-secondary-button h-3.5 w-2/4" />
              <Skeleton className="bg-secondary-button h-3 w-3/4" />
            </div>
          </div>
          <CommandList>
            <CommandSeparator />
            <CommandGroup>
              <CommandItem>
                <span>Upgrade to Pro</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup>
              <CommandItem className="p-0">
                <button
                  className="h-full w-full px-2 py-1.5 text-left"
                  onClick={() => {
                    if (pathname !== "/settings") router.push("/settings");
                    setSettingsPage("notifications");
                  }}
                >
                  Notifications
                </button>
              </CommandItem>

              <CommandItem className="p-0">
                <button
                  className="h-full w-full px-2 py-1.5 text-left"
                  onClick={() => {
                    if (pathname !== "/settings") router.push("/settings");
                    setSettingsPage("my-listings");
                  }}
                >
                  My listings
                </button>
              </CommandItem>

              <CommandItem className="p-0">
                <button
                  className="h-full w-full px-2 py-1.5 text-left"
                  onClick={() => {
                    if (pathname !== "/settings") router.push("/settings");
                    setSettingsPage("my-profile");
                  }}
                >
                  Account
                </button>
              </CommandItem>
            </CommandGroup>

            <CommandSeparator />
            <CommandGroup>
              <CommandItem>
                <span>Log out</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
