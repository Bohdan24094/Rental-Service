import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import SecondaryButton from "@/components/app-ui/common/buttons/secondary-button";
import DatePicker from "@/components/ui/data-picker";
import { Input, InputProps } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import locker from "@/svg/locker.svg";
import { Globe2Icon, icons, Pencil } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import twitter from "@/svg/twitter.svg";
import instagram from "@/svg/instagram.svg";
import facebook from "@/svg/facebook.svg";
import PhoneInput from "@/components/app-ui/common/inputs/phone-input";
import { MultiSelect } from "@/components/app-ui/common/select/multi-select";
import { UserReturnProps } from "@/types/api";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import userMutation from "@/lib/mutation/user";

function ProfileInput({
  isEdit,
  className,
  ...rest
}: { isEdit: boolean; className?: string | undefined } & InputProps) {
  return (
    <Input
      className={cn(
        "font-[400] transition-all disabled:cursor-auto disabled:opacity-100 md:text-xs lg:text-sm",
        isEdit && "border-primary",
        className,
      )}
      disabled={!isEdit}
      {...rest}
    />
  );
}
const options = [
  {
    value: "english",
    label: "English",
    icon: Globe2Icon,
  },
  { value: "vue", label: "Vue.js" },
  { value: "angular", label: "Angular" },
  { value: "s", label: "s" },
  { value: "b", label: "b" },
  { value: "d", label: "d" },
];

const profilePersonalInformationSchema = z.object({
  // fullName: z.string().optional(),
  username: z.string().optional(),
  phoneNumber: z.string().optional(),
  emailAddress: z.string().optional(),
  dateOfBirth: z.string().optional().nullable(),
  gender: z.string().optional(),
});

type profilePersonalInformation = z.infer<
  typeof profilePersonalInformationSchema
>;

export default function ProfilePersonalInformation({
  userInfo,
}: {
  userInfo: UserReturnProps;
}) {
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [selectedValues, setSelectedValues] = useState<string[]>([]);

  const defaultData = {
    username: userInfo.username || "",
    phoneNumber: userInfo.phoneNumber || "",
    emailAddress: userInfo.emailAddress || "",
    dateOfBirth: userInfo.dateOfBirth,
    gender: userInfo.gender || "",
  };

  const {
    reset,
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<profilePersonalInformation>({
    resolver: zodResolver(profilePersonalInformationSchema),
  });

  const update = userMutation({ opt: { onSuccess: () => setIsEdit(false) } });

  const onSubmit: SubmitHandler<profilePersonalInformation> = (data) => {
    console.log(data as any);
    update.mutate(data as any);
  };

  useEffect(() => reset(defaultData), [userInfo]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative flex flex-col gap-8 overflow-hidden"
    >
      <span className="flex justify-between">
        <b className="font-[600] leading-[42px] text-secondary md:text-[24.8px] lg:text-[32px]">
          Personal information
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
      <div className="grid grid-cols-2 gap-4 *:flex *:flex-col *:gap-[10px] *:font-[600] *:text-secondary md:*:text-sm lg:*:text-base">
        <Label>
          <span className="md:text-sm lg:text-base">Username</span>
          <ProfileInput
            placeholder="Enter name"
            defaultValue={"@aalex0372"}
            {...register("username")}
            isEdit={isEdit}
          />
        </Label>

        <div
          className={cn(isEdit ? "pointer-events-auto" : "pointer-events-none")}
        >
          <span className="md:text-sm lg:text-base">Date of Birth</span>
          <DatePicker
            key={userInfo?.dateOfBirth}
            defaultValue={
              userInfo?.dateOfBirth
                ? new Date(userInfo?.dateOfBirth)
                : undefined
            }
            disabled={!isEdit}
            onChange={(value) =>
              register("dateOfBirth").onChange({
                target: {
                  name: "dateOfBirth",
                  value: !isNaN(new Date(value).getTime())
                    ? new Date(value).toISOString()
                    : null,
                },
              })
            }
            className={cn(isEdit && "border-primary", "w-full")}
          />
        </div>

        <Label
          className={cn(
            "[&_*]:!cursor-auto [&_*]:!opacity-100",
            isEdit && "[&_button]:border-primary [&_input]:border-primary",
          )}
        >
          <span className="md:text-sm lg:text-base">Phone</span>
          <PhoneInput
            type="tel"
            disabled={!isEdit}
            defaultCountry="IL"
            placeholder="Enter a phone number"
            value={
              userInfo?.phoneNumber ? `+${userInfo?.phoneNumber}` : undefined
            }
            {...register("phoneNumber").ref}
            {...register("phoneNumber").onBlur}
            onChange={(value) => {
              register("phoneNumber").onChange({
                target: {
                  name: "phoneNumber",
                  value: value.replace("+", "").replaceAll(" ", ""),
                },
              });
            }}
            className={cn(
              "font-[400] transition-all md:text-xs lg:text-sm",
              errors.phoneNumber?.message &&
                "transition-all *:border-red-300 *:bg-red-100 *:!ring-red-400 *:duration-150 *:placeholder:text-red-600 hover:[&>button]:bg-red-200",
            )}
          />
        </Label>

        <div
          className={cn(isEdit ? "pointer-events-auto" : "pointer-events-none")}
        >
          <span className="md:text-sm lg:text-base">Gender</span>
          <Select
            key={userInfo?.gender}
            defaultValue={userInfo?.gender ? userInfo.gender : undefined}
            disabled={!isEdit}
            {...register("gender")}
            onValueChange={(value) =>
              register("gender").onChange({
                target: {
                  name: "gender",
                  value: value.toString(),
                },
              })
            }
          >
            <SelectTrigger
              className={cn(
                "w-full transition-all *:font-[400] disabled:opacity-100 md:h-8 md:*:text-xs lg:h-10 lg:*:text-sm",
                isEdit && "border-primary",
              )}
            >
              <SelectValue placeholder="Select a gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup className="*:justify-between">
                <SelectItem value="Apple">Apple</SelectItem>
                <SelectItem value="Banana">Banana</SelectItem>
                <SelectItem value="Blueberry">Blueberry</SelectItem>
                <SelectItem value="Grapes">Grapes</SelectItem>
                <SelectItem value="Pineapple">Pineapple</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <Label>
          <span className="md:text-sm lg:text-base">Email</span>
          <ProfileInput
            placeholder="Enter email address"
            defaultValue={"AndreyKrav.com"}
            {...register("emailAddress")}
            isEdit={isEdit}
            type="email"
          />
        </Label>

        <div className={cn(!isEdit && "[&_*]:!pointer-events-none")}>
          <span className="md:text-sm lg:text-base">Spoken Language</span>
          <MultiSelect
            maxCount={2}
            options={options}
            disabled={!isEdit}
            value={selectedValues}
            onValueChange={setSelectedValues}
            className={cn(
              "bg-background !opacity-100 hover:bg-background",
              isEdit && "border-primary",
            )}
          />
        </div>

        <div>
          <span className="md:text-sm lg:text-base">Media link</span>
          <span className="relative flex items-center">
            <Image
              className="absolute left-[14px]"
              src={twitter}
              width={0}
              height={0}
              alt=""
            />
            <ProfileInput
              isEdit={isEdit}
              className="pl-[44px]"
              placeholder="Enter link"
              name="interface-language"
            />
          </span>
          <span className="relative flex items-center">
            <Image
              className="absolute left-[14px]"
              src={instagram}
              width={0}
              height={0}
              alt=""
            />
            <ProfileInput
              isEdit={isEdit}
              className="pl-[44px]"
              placeholder="Enter link"
              name="interface-language"
            />
          </span>
          <span className="relative flex items-center">
            <Image
              className="absolute left-[14px]"
              src={facebook}
              width={0}
              height={0}
              alt=""
            />
            <ProfileInput
              isEdit={isEdit}
              className="pl-[44px]"
              placeholder="Enter link"
              name="interface-language"
            />
          </span>
        </div>

        <div className="relative pt-[30px]">
          <span className="w-2/3 whitespace-pre font-[400] leading-[26px] tracking-wider text-muted-text md:text-sm lg:text-base">
            {`Don't forget to adjust your \nprivacy settings according to \nyour preferences.`}
          </span>
          <Image className="absolute bottom-0 right-0" src={locker} alt="" />
        </div>
      </div>
    </form>
  );
}
