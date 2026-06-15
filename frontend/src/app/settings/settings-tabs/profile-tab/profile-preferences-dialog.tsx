import DarkButton from "@/components/app-ui/common/buttons/dark-button";
import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import SecondaryButton from "@/components/app-ui/common/buttons/secondary-button";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { EllipsisVertical, Music, RefreshCw } from "lucide-react";
import {
  Dispatch,
  ReactNode,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import { PreferenceProps, preferences } from "./preferences";

const PreferencesBadge = ({
  icon,
  name,
  status,
  setPreferences,
}: {
  setPreferences: Dispatch<SetStateAction<PreferenceProps[]>>;
} & PreferenceProps) => {
  const UpdateStatus = () => {
    setPreferences((current) => {
      const newStatus =
        status + 1 > 1 ? -1 : ((status + 1) as PreferenceProps["status"]);
      const currentBadge = current.find(
        (preference) => preference.name === name,
      );

      if (currentBadge) currentBadge.status = newStatus;
      return [...current];
    });
  };

  return (
    <button
      onClick={UpdateStatus}
      className={cn(
        "flex items-center gap-2 rounded-lg bg-button px-[10px] py-[4.5px] text-black transition-all *:text-sm *:font-[400]",
        status === -1 && "bg-red-100 text-wrong",
        status === 1 && "bg-primary-foreground text-primary",
      )}
    >
      {/* <Music className="md:size-4 lg:size-[18px]" /> */}
      <span className="md:text-xs lg:text-sm">{name}</span>
    </button>
  );
};

export default function ProfilePreferencesDialog({
  children,
  onChange,
}: {
  children: ReactNode;
  onChange?: (preferences: PreferenceProps[]) => void;
}) {
  const [sortChar, setSortChar] = useState<string | null>(null);
  const [Preferences, setPreferences] = useState(structuredClone(preferences));

  const reset = () => setPreferences(structuredClone(preferences));

  useEffect(
    () =>
      onChange && onChange(Preferences.filter(({ status }) => status !== 0)),
    [Preferences],
  );

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className={cn(
          "flex max-h-[calc(100%-64px)] max-w-[698px] flex-col gap-0 overflow-hidden !rounded-3xl bg-white p-0 transition-all duration-300 md:h-[604.4px] lg:h-[674.69px] [&>button]:hidden",
        )}
      >
        <DialogHeader className="z-10 h-fit p-6 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05),_0px_62px_62px_0px_rgba(0,_0,_0,_0.04),_0px_139px_83px_0px_rgba(0,_0,_0,_0.03),_0px_246px_99px_0px_rgba(0,_0,_0,_0.01)] md:py-4 lg:py-6">
          <DialogTitle className="flex items-center justify-between">
            <span className="font-[600] leading-[42px] text-secondary md:text-[26px] lg:text-[32px]">
              Interests
            </span>
            <Button
              onClick={reset}
              className="group relative !m-0 h-fit rounded-full !bg-white p-0 text-muted-text opacity-60 transition-all duration-300 hover:text-primary hover:opacity-100"
            >
              Reset
              <span className="bg-button-muted-text absolute bottom-0 h-[1.5px] w-[0%] rounded-full transition-all duration-300 group-hover:w-full group-hover:bg-primary" />
            </Button>
          </DialogTitle>
          <DialogDescription className="hidden" />
        </DialogHeader>

        <main className="relative flex max-h-[495px] grow flex-col gap-6 overflow-y-scroll p-6">
          <div
            className={cn(
              "fixed left-0 top-[82px] z-10 flex flex-row flex-wrap justify-center gap-2 bg-white/40 p-6 backdrop-blur-sm",
              "*:z-10 *:size-8 *:bg-white *:p-0 *:uppercase *:text-black *:shadow-[0px_0px_3px_0px_rgba(0,_0,_0,_0.1),_0px_3px_4px_0px_rgba(0,_0,_0,_0.09)]",
            )}
          >
            <Button
              onClick={() => {
                setSortChar(null);
              }}
              className={cn(
                "hover:bg-white hover:brightness-[.85]",
                sortChar === null && "!bg-primary !text-white",
              )}
            >
              <EllipsisVertical />
            </Button>

            {"abcdefghijklmnopqrstuvwxyz".split("").map((char) => (
              <Button
                key={char}
                className={cn(
                  "hover:bg-white hover:brightness-[.85]",
                  char === sortChar && "!bg-primary !text-white",
                )}
                onClick={() => {
                  setSortChar(char);
                }}
              >
                {char}
              </Button>
            ))}
          </div>
          <section className="mt-24 flex flex-wrap gap-x-3 gap-y-2">
            {Preferences.filter(({ name }) => {
              if (sortChar === null) return true;
              return name.at(0)?.toUpperCase() === sortChar?.toUpperCase();
            }).map((preference, index) => (
              <PreferencesBadge
                {...preference}
                setPreferences={setPreferences}
                key={`preference-${preference.name}-${preference.status}-${index}`}
              />
            ))}
          </section>
        </main>

        <DialogFooter className="z-10 flex h-fit gap-4 bg-white p-6 shadow-[0px_-1px_2px_0px_rgba(0,_0,_0,_0.05),_0px_-3px_3px_0px_rgba(0,_0,_0,_0.04),_0px_-7px_4px_0px_rgba(0,_0,_0,_0.03),_0px_-12px_5px_0px_rgba(0,_0,_0,_0.01)] *:w-full md:py-4 lg:py-6">
          <SecondaryButton>Cancel</SecondaryButton>
          <PrimaryButton>Apply</PrimaryButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
