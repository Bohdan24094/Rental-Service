import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import SecondaryButton from "@/components/app-ui/common/buttons/secondary-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import default_profile_pic from "@/images/profile-base-pic.png";
import userMutation from "@/lib/mutation/user";
import { cn } from "@/lib/utils";
import { UserReturnProps } from "@/types/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImageOff, ImageUpIcon, Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";

const profileHeaderSchema = z.object({
  // fullName: z.string().optional(),
  location: z.string().optional(),
  avatarUrl: z.string().optional(),
  profileBg: z.string().optional(),
  profession: z.string().optional(),
  description: z.string().optional(),
});

type profileHeaderData = z.infer<typeof profileHeaderSchema>;

export default function ProfileHeader({
  userInfo,
}: {
  userInfo: UserReturnProps;
}) {
  const [isEdit, setIsEdit] = useState<boolean>(false);

  const defaultData = {
    description: userInfo.description || "",
    location: userInfo.location || "",
    profession: userInfo.profession || "",
  };

  const { reset, register, handleSubmit, getValues } =
    useForm<profileHeaderData>({
      resolver: zodResolver(profileHeaderSchema),
    });

  const update = userMutation({ opt: { onSuccess: () => setIsEdit(false) } });

  const onSubmit: SubmitHandler<profileHeaderData> = (data) => {
    update.mutate(data as any);
  };

  useEffect(() => reset(defaultData), [userInfo]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative flex flex-col justify-end overflow-hidden !p-0"
    >
      <div className="relative h-52 w-full">
        <Image
          alt=""
          width={0}
          height={0}
          src={default_profile_pic}
          className="left-0 top-0 h-full w-full object-cover object-center"
        />
        <div
          className={cn(
            "absolute top-0 flex h-full w-full flex-col items-center justify-center gap-2 rounded-t-3xl bg-black/50 text-white opacity-0 backdrop-blur-[2px] transition-all",
            isEdit && "opacity-100",
          )}
        >
          <h2 className="text-lg font-[600]">Optimal dimensions 864x106 px </h2>
          <div className="flex gap-2">
            <PrimaryButton className="min-w-fit px-5">
              Replace banner
            </PrimaryButton>
            <Button
              variant={"ghost"}
              className="group relative rounded-full duration-300 hover:bg-transparent hover:text-white"
            >
              Remove
              <span className="absolute bottom-2 h-0.5 w-[0%] bg-wrong transition-all group-hover:w-3/4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="relative z-10 h-fit w-full bg-white p-8 pt-6">
        <div className="relative flex justify-between gap-6 md:mb-7 lg:mb-8">
          <div className="flex h-full flex-col items-center md:min-w-32 lg:min-w-36">
            <label className="absolute flex -translate-y-[40%] items-center justify-center overflow-hidden rounded-full border-2 border-white bg-gray-100 md:size-32 lg:size-36">
              {!isEdit ? (
                <ImageOff size={48} className="stroke-[1.7] text-gray-400" />
              ) : null}

              <input type="file" disabled={!isEdit} className="hidden" />

              <div
                className={cn(
                  "absolute flex h-full w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-full bg-black/50 text-white opacity-0 backdrop-blur-[2px] transition-all",
                  isEdit && "opacity-100",
                )}
              >
                <ImageUpIcon size={30} className="stroke-[1.6]" />
                <span className="text-sm font-[500]">Click to upload</span>
              </div>
            </label>

            {isEdit ? (
              <Button
                variant={"ghost"}
                className="absolute bottom-0 items-center p-0 px-4 pt-0.5 text-wrong hover:bg-red-50 hover:text-wrong md:h-8 lg:h-10"
              >
                <Trash2 className="mb-1 !h-5 !w-5" />
                <span className="!h-fit font-normal md:text-xs lg:text-sm">
                  Remove
                </span>
              </Button>
            ) : null}
          </div>

          <div className="flex w-full flex-col gap-2">
            {isEdit ? (
              <Label className="flex w-[calc(50%-8px)] flex-col gap-1">
                <h1 className="font-[600] md:text-sm lg:text-base">
                  Full name
                </h1>
                <Input // {...register("fullName")}
                  className="border-primary"
                />
              </Label>
            ) : (
              <h2 className="font-[600] text-secondary md:text-[24.8px] lg:text-[32px] lg:leading-[42px]">
                Eagle’s Peak
              </h2>
            )}

            {isEdit ? (
              <div className="flex gap-4 *:w-full">
                <Label className="flex flex-col gap-1">
                  <h1 className="font-[600] md:text-sm lg:text-base">
                    Profession
                  </h1>
                  <Input
                    {...register("profession")}
                    className="border-primary"
                  />
                </Label>
                <Label className="flex flex-col gap-1">
                  <h1 className="font-[600] md:text-sm lg:text-base">
                    Location
                  </h1>
                  <span>
                    <Input
                      {...register("location")}
                      className="border-primary"
                    />
                  </span>
                </Label>
              </div>
            ) : (
              <h3 className="font-[400] text-muted-text md:text-xs lg:text-sm">
                <b className="font-[600] md:text-sm lg:md:text-sm lg:text-base">
                  {userInfo.profession || ""}&ensp;
                </b>
                based in {userInfo.location || ""}
              </h3>
            )}
          </div>

          {isEdit ? (
            <span className="absolute right-0 flex gap-4">
              <PrimaryButton type="submit" className="min-w-fit px-5">
                <span className="font-[500] md:text-xs lg:text-sm">Save</span>
              </PrimaryButton>

              <SecondaryButton
                onClick={() => {
                  setIsEdit(false);
                  reset();
                }}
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
        </div>

        {isEdit ? (
          <Textarea
            {...register("description")}
            className="h-[140px] resize-none border-primary font-[400] tracking-wider md:text-sm lg:md:text-sm lg:text-base"
          />
        ) : (
          <p className="font-[400] tracking-wider md:text-sm lg:md:text-sm lg:text-base">
            {userInfo.description || ""}
          </p>
        )}
      </div>
    </form>
  );
}
