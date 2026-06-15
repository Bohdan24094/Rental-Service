"use client";
import DarkButton from "@/components/app-ui/common/buttons/dark-button";
import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import SecondaryButton from "@/components/app-ui/common/buttons/secondary-button";
import {
  CheckboxGroup,
  CheckboxItem,
} from "@/components/app-ui/common/inputs/checkbox-group";
import PhoneInput from "@/components/app-ui/common/inputs/phone-input";
import {
  StepItem,
  StepperApi,
  StepProps,
} from "@/components/app-ui/common/stepper/stepper";
import { Input } from "@/components/ui/input";
import { ListingFormContext } from "@/context/create-listing-form-context";
import listing_map from "@/images/listing-map.png";
import { Agent } from "@/lib/enums/Agent";
import { ContactMethod } from "@/lib/enums/ContactMethod";
import { OnlineTour } from "@/lib/enums/OnlineTour";
import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useContext, useEffect, useState } from "react";
import ListingFormTitle from "./steps-ui/listening-title";

export default function ThirdStep({ defaultProps }: StepProps) {
  const stpperApi = useContext(StepperApi);
  const [key, setKey] = useState(+new Date());

  const [agentsInvolved, setAgentsInvolved] = useState<
    "agent-fee-applies" | "no-agent-fee"
  >("agent-fee-applies");

  const [contactMethod, setContactMethod] = useState<
    "calls" | "messages" | "calls-and-messages"
  >("calls-and-messages");

  const [onlineTour, setOnlineTour] = useState<"will-do" | "don’t-want-to">(
    "will-do",
  );

  const {
    trigger,
    register,
    setValue,
    clearErrors,
    UpdateDefultValues,
    formState: { errors },
  } = useContext(ListingFormContext);

  useEffect(() => setValue("onlineTour", onlineTour), [onlineTour]);
  useEffect(() => setValue("contactMethod", contactMethod), [contactMethod]);
  useEffect(() => setValue("agentsInvolved", agentsInvolved), [agentsInvolved]);
  useEffect(() => {
    if (defaultProps) {
      defaultProps.onlineTour &&
        setOnlineTour(OnlineTour[defaultProps.onlineTour] as any);
      defaultProps.agentsInvolved &&
        setAgentsInvolved(Agent[defaultProps.agentsInvolved] as any);
      defaultProps.contactMethod &&
        setContactMethod(ContactMethod[defaultProps.contactMethod] as any);
      setKey(+new Date());
    }
  }, [defaultProps]);

  const hendaleNext = async () => {
    const isValide = await trigger(["phoneNumber", "location"]);
    if (isValide) {
      UpdateDefultValues();
      stpperApi.Next();
      clearErrors();
    }
  };

  return (
    <StepItem className="relative flex h-full gap-8 *:relative *:flex *:cursor-pointer *:flex-col *:overflow-hidden *:rounded-3xl *:bg-white *:shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D,0px_139px_83px_0px_#00000008,0px_246px_99px_0px_#00000003]">
      <main className="flex grow flex-col gap-6 p-6">
        <section className="relative flex h-[calc(100%-64px)] grow gap-6">
          <div className="grid w-[30%] grid-cols-1 grid-rows-[auto_1fr] gap-[10px]">
            <CheckboxGroup
              requered
              key={`contacts-${key}`}
              onChange={setContactMethod}
              defaultValue={contactMethod}
            >
              <ListingFormTitle>Method of Communication</ListingFormTitle>
              <CheckboxItem value="calls-and-messages">
                Calls & Messages
              </CheckboxItem>
              <CheckboxItem value="messages">Messages Only</CheckboxItem>
              <CheckboxItem value="calls">Calls Only</CheckboxItem>
            </CheckboxGroup>

            <div className="flex flex-col gap-[10px]">
              <ListingFormTitle>Phone *</ListingFormTitle>
              <PhoneInput
                type="tel"
                name="phoneNumber"
                defaultCountry="IL"
                value={
                  defaultProps?.phoneNumber
                    ? `+${defaultProps?.phoneNumber}`
                    : undefined
                }
                {...register("phoneNumber").ref}
                {...register("phoneNumber").onBlur}
                placeholder="Enter a phone number"
                onChange={(value) => {
                  register("phoneNumber").onChange({
                    target: {
                      name: "phoneNumber",
                      value: value.toString().replace("+", ""),
                    },
                  });
                }}
                className={cn(
                  errors.phoneNumber?.message &&
                    "transition-all *:border-red-300 *:bg-red-100 *:!ring-red-400 *:duration-150 *:placeholder:text-red-600 hover:[&>button]:bg-red-200",
                )}
              />
            </div>
          </div>

          <div className="flex w-[30%] flex-col gap-[14px] rounded-lg">
            <CheckboxGroup
              requered
              key={`agents-${key}`}
              onChange={setAgentsInvolved}
              defaultValue={agentsInvolved}
            >
              <ListingFormTitle>Agents involved</ListingFormTitle>
              <CheckboxItem value="agent-fee-applies">
                Agent Fee Applies
              </CheckboxItem>
              <CheckboxItem value="no-agent-fee">No Agent Fee</CheckboxItem>
            </CheckboxGroup>

            <CheckboxGroup
              requered
              key={`online-tour-${key}`}
              onChange={setOnlineTour}
              defaultValue={onlineTour}
            >
              <ListingFormTitle>Online Tour of Property</ListingFormTitle>
              <CheckboxItem value="will-do">Will Do</CheckboxItem>
              <CheckboxItem value="don’t-want-to">Don’t Want to</CheckboxItem>
            </CheckboxGroup>
          </div>

          <div className="flex w-[40%] flex-col gap-2 rounded-lg">
            <ListingFormTitle>Location *</ListingFormTitle>
            <Input
              {...register("location")}
              placeholder="City, street and house number"
              className={cn(
                errors.location?.message &&
                  "border-red-300 bg-red-100 !ring-red-400 transition-all placeholder:text-red-600",
              )}
            />
            <div className="group relative flex items-center overflow-hidden rounded-lg">
              <Image
                alt=""
                width={0}
                height={0}
                src={listing_map}
                className="object-cover transition-all group-hover:scale-105"
              />
              <div className="absolute right-6 flex flex-col overflow-hidden rounded-full bg-white shadow-[0px_0px_6px_0px_#00000070] *:p-[7px]">
                <Plus
                  size={32}
                  className="bg-white transition-all hover:brightness-90"
                />
                <span className="h-0.5 w-full bg-muted !p-0" />
                <Minus
                  size={32}
                  className="bg-white transition-all hover:brightness-90"
                />
              </div>
            </div>
          </div>
        </section>

        <footer className="flex justify-between">
          <DarkButton
            onClick={() => {
              UpdateDefultValues();
              stpperApi.Back();
            }}
            className="md:min-w-[128px] lg:min-w-[158px]"
          >
            Back
          </DarkButton>
          <span className="flex gap-4">
            <SecondaryButton className="md:min-w-[128px] lg:min-w-[158px]">
              Save & Exit
            </SecondaryButton>
            <PrimaryButton
              onClick={hendaleNext}
              className="md:min-w-[128px] lg:min-w-[158px]"
            >
              Next
            </PrimaryButton>
          </span>
        </footer>
      </main>
    </StepItem>
  );
}
