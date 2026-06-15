import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import SecondaryButton from "@/components/app-ui/common/buttons/secondary-button";
import { Label } from "@/components/ui/label";
import { Drama, FlameKindling, Music, Pencil } from "lucide-react";
import { useState } from "react";
import Range from "../settings-ui/range";
import { cn } from "@/lib/utils";
import ProfilePreferencesDialog from "./profile-preferences-dialog";
import { PreferenceProps } from "./preferences";
import { DndContext } from "@dnd-kit/core";
import GoalsDnd from "./GoalsDnd";

export default function ProfileRoomating() {
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [chosenPreferences, setChosenPreferences] = useState<
    PreferenceProps[] | null
  >(null);

  return (
    <section className="relative flex flex-col gap-8 overflow-hidden">
      <span className="flex justify-between">
        <b className="font-[600] leading-[42px] text-secondary md:text-[24.8px] lg:text-[32px]">
          Roomating
        </b>
        {isEdit ? (
          <span className="flex gap-4">
            <PrimaryButton className="min-w-fit px-5">
              <span className="font-[500] md:text-xs lg:text-sm">Save</span>
            </PrimaryButton>

            <SecondaryButton
              onClick={() => setIsEdit(false)}
              className="rounded-full bg-button px-5 text-black *:gap-1"
            >
              <span className="font-[500] md:text-xs lg:text-sm">Cancel</span>
            </SecondaryButton>
          </span>
        ) : (
          <SecondaryButton
            onClick={() => setIsEdit(true)}
            className="rounded-full bg-button pr-[25px] text-black *:gap-1"
          >
            <Pencil
              fill="black"
              className="stroke-button md:!size-3.5 lg:!size-4"
            />
            <span className="font-[500] md:text-xs lg:text-sm">Edit</span>
          </SecondaryButton>
        )}
      </span>

      <div className="grid grid-cols-2 gap-4 *:font-[600] *:text-secondary md:*:text-sm lg:*:text-base">
        <ProfilePreferencesDialog
          onChange={(preferences) => setChosenPreferences(preferences)}
        >
          <div
            className={cn(
              "pointer-events-none relative flex flex-col gap-4 rounded-none p-0 transition-all",
              isEdit &&
                "pointer-events-auto cursor-pointer rounded-2xl bg-button p-4",
            )}
          >
            <span className="md:text-sm lg:text-base">
              Interests Like & dislike
            </span>

            {!Boolean(chosenPreferences?.length) ? (
              <div className="absolute left-0 top-0 flex h-full w-full flex-col items-center justify-center gap-2 text-gray-400">
                <FlameKindling size={96} className="stroke-[1.2]" />
                <span>It's empty for now :[</span>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  {chosenPreferences
                    ?.filter(({ status }) => status === 1)
                    .map(({ icon, name, status }, index) => (
                      <div
                        key={`chosen-preference-${name}-${status}-${index}`}
                        className={cn(
                          "flex items-center gap-2 rounded-lg bg-button px-[10px] py-[4.5px] text-black transition-all *:text-sm *:font-[400]",
                          status === -1 && "bg-red-100 text-wrong",
                          status === 1 && "bg-primary-foreground text-primary",
                        )}
                      >
                        <span className="md:text-xs lg:text-sm">{name}</span>
                      </div>
                    ))}
                </div>

                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  {chosenPreferences
                    ?.filter(({ status }) => status === -1)
                    .map(({ icon, name, status }, index) => (
                      <div
                        key={`chosen-preference-${name}-${status}-${index}`}
                        className={cn(
                          "flex items-center gap-2 rounded-lg bg-button px-[10px] py-[4.5px] text-black transition-all *:text-sm *:font-[400]",
                          status === -1 && "bg-red-100 text-wrong",
                          status === 1 && "bg-primary-foreground text-primary",
                        )}
                      >
                        <span className="md:text-xs lg:text-sm">{name}</span>
                      </div>
                    ))}
                </div>
              </>
            )}
          </div>
        </ProfilePreferencesDialog>

        <div
          className={cn(
            "flex flex-col gap-4",
            !isEdit && "pointer-events-none",
          )}
        >
          <span className="md:text-sm lg:text-base">Motivations</span>
          <div className="flex flex-col gap-4 *:flex *:flex-col md:*:gap-3 lg:*:gap-4">
            <Label>
              <span className="md:text-xs lg:text-sm">Price</span>
              <Range variant="default" />
            </Label>

            <Label>
              <span className="md:text-xs lg:text-sm">Comfort</span>
              <Range variant="default" />
            </Label>

            <Label>
              <span className="md:text-xs lg:text-sm">Conversation</span>
              <Range variant="default" />
            </Label>

            <Label>
              <span className="md:text-xs lg:text-sm">Speed</span>
              <Range variant="default" />
            </Label>

            <Label>
              <span className="md:text-xs lg:text-sm">Loyalty/Miles</span>
              <Range variant="default" />
            </Label>
          </div>
        </div>

        <div
          className={cn(
            "flex flex-col gap-4 pr-4",
            !isEdit && "pointer-events-none",
          )}
        >
          <span className="md:text-sm lg:text-base">Personality</span>
          <div className="flex flex-col gap-4 *:flex *:flex-col md:*:gap-3 lg:*:gap-4 [&>span]:*:flex [&>span]:*:justify-between">
            <Label>
              <span className="md:text-xs lg:text-sm">
                <span>Introvert</span> <span>Extrovert</span>
              </span>
              <Range variant="double-sided" />
            </Label>

            <Label>
              <span className="md:text-xs lg:text-sm">
                <span>Analytical</span> <span>Creative</span>
              </span>
              <Range variant="double-sided" />
            </Label>

            <Label>
              <span className="md:text-xs lg:text-sm">
                <span>Loyal</span> <span>Fickle</span>
              </span>
              <Range variant="double-sided" />
            </Label>

            <Label>
              <span className="md:text-xs lg:text-sm">
                <span>Passive</span> <span>Active</span>
              </span>
              <Range variant="double-sided" />
            </Label>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className="md:text-sm lg:text-base">Goals</span>
          <div className="relative flex flex-col gap-2">
            <GoalsDnd />
          </div>
        </div>
      </div>
    </section>
  );
}
