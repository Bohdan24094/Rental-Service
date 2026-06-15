"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ListingFormData } from "@/lib/context/create-listing-form-context";
import { cn } from "@/lib/utils";
import { ListingReturnProps } from "@/types/api";
import React, { createContext, ReactElement, ReactNode, useState } from "react";

const StepperApi = createContext<{
  selected: number;
  Next: () => void;
  Back: () => void;
}>({ selected: 1, Next: () => {}, Back: () => {} });

export type StepperProps = {
  steps: number;
  current_step?: number;
  children: ReactNode | ReactNode[];
  defaultProps?: ListingFormData | null;
};

export type StepProps = {
  defaultProps?: ListingFormData;
};

function Stepper({
  steps,
  children,
  defaultProps,
  current_step = 1,
}: StepperProps) {
  const [dir, setDir] = useState<"next" | "back">("next");
  const [currentStep, setCurrentStep] = useState(current_step);

  const Next = () => {
    setDir("next");
    setCurrentStep((current) => current + 1);
  };
  const Back = () => {
    setDir("back");
    setCurrentStep((current) => current - 1);
  };

  return (
    <StepperApi.Provider
      value={{ selected: currentStep, Next: Next, Back: Back }}
    >
      <Tabs value={`step-${currentStep}`} className="z-10 w-full">
        <div className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D]">
          <span className="flex items-end gap-4">
            <h1 className="text-3xl font-[600] leading-[42px]">
              CreateListing
            </h1>
            <h3 className="font-[400] tracking-wider text-muted-text md:text-xs lg:text-sm">
              Creation will take place in 4 stages
            </h3>
          </span>
          <TabsList className="h-fit w-full grid-cols-4 justify-start gap-3 rounded-none bg-transparent p-0 *:rounded-full *:bg-[#ECEDF1] *:p-0 *:text-muted-text md:*:text-sm lg:*:text-base [&>button]:h-8 [&>button]:w-8 [&>button]:border-[3px]">
            {Array.from({ length: steps }).map((_, index) => (
              <React.Fragment key={`step-${index}`}>
                <TabsTrigger
                  value={`step-${index + 1}`}
                  className={cn(
                    currentStep >= index + 1 &&
                      "border-primary-background !bg-primary !text-white transition-all duration-300",
                    currentStep === index + 1 && dir === "next" && "delay-125",
                    currentStep === index && dir === "back" && "delay-125",
                  )}
                >
                  {index + 1}
                </TabsTrigger>
                {steps !== index + 1 ? (
                  <div className="relative flex h-1.5 overflow-hidden bg-[#ECEDF1] md:w-32 lg:w-36">
                    <span
                      className={cn(
                        "h-full w-full -translate-x-[102%] bg-primary-background transition-all duration-300",
                        currentStep > index && "translate-x-[0%]",
                        currentStep === index + 1 && "-translate-x-1/2",
                        currentStep === index + 1 &&
                          dir === "next" &&
                          "delay-125",
                        currentStep === index + 1 &&
                          dir === "back" &&
                          "delay-125",
                      )}
                    />
                  </div>
                ) : null}
              </React.Fragment>
            ))}
          </TabsList>
          <span className="flex items-end gap-3 text-muted-text">
            <b className="font-[600] md:text-xs lg:text-sm">
              Stage {currentStep}
            </b>
            <p className="mb-[.75px] text-xs font-[400]">
              To continue, please select one of the two options.
            </p>
          </span>
        </div>

        {Array.from({ length: steps }).map((_, index) => (
          <TabsContent
            key={`step-tab-${index}`}
            value={`step-${index + 1}`}
            className="absolute mt-8 h-[calc(100%-208px)] w-full"
          >
            {children instanceof Array
              ? React.cloneElement(
                  children[index] as ReactElement<StepperProps>,
                  {
                    defaultProps: defaultProps,
                  },
                )
              : React.cloneElement(children as ReactElement<StepperProps>, {
                  defaultProps: defaultProps,
                })}
          </TabsContent>
        ))}
      </Tabs>
    </StepperApi.Provider>
  );
}

function StepItem({
  children,
  className,
}: {
  children?: ReactNode;
  className?: HTMLElement["className"];
}) {
  return <div className={className}>{children}</div>;
}

export { StepItem, Stepper, StepperApi };
