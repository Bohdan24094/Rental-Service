import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { TabsContent } from "@/components/ui/tabs";
import legalBg from "@/svg/legal-bg.svg";
import termsOfService from "@/svg/terms-of-service.svg";
import policyPrivacy from "@/svg/policy-privacy.svg";
import astronaut from "@/images/astronaut.png";
import Image from "next/image";

export default function LegalTab() {
  return (
    <TabsContent
      value="legal"
      className="relative !m-0 flex max-h-full w-full flex-col items-center justify-center overflow-hidden rounded-tl-4xl pt-8 data-[state=inactive]:hidden"
    >
      <Image
        className="fixed right-2 top-[88px] -z-10 h-fit mix-blend-darken md:w-[calc(100%-387px)] lg:w-[calc(100%-431px)]"
        src={legalBg}
        alt=""
      />
      <div
        style={{
          background:
            "radial-gradient(84.78% 82% at 51.53% 18%, rgba(9, 139, 248, 0.6) 0%, rgba(255, 255, 255, 0.6) 62%)",
        }}
        className="fixed -top-1/4 right-2 -z-10 h-screen opacity-35 mix-blend-darken md:w-[calc(100%-387px)] lg:w-[calc(100%-431px)]"
      />

      <div className="relative flex h-full w-full flex-col gap-6 pl-8">
        <div className="flex flex-col items-center gap-6 pb-3 pt-8">
          <span className="flex flex-col items-center gap-3">
            <h1 className="font-[600] leading-10 md:text-[36px] lg:text-[40px]">
              How shutafim Operates
            </h1>
            <h3 className="font-[400] text-muted-text md:text-sm lg:text-base">
              Policies and Guidelines for the Shutafim Community
            </h3>
          </span>
        </div>

        <div className="flex gap-6 pt-3 *:grow *:shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D]">
          <Card className="flex flex-col gap-8 rounded-3xl border-none p-8 *:p-0">
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 p-0">
              <span className="flex flex-col gap-2">
                <h2 className="font-[600] md:text-base lg:text-lg">
                  Terms of service
                </h2>
                <p className="font-[400] text-muted-text md:text-sm lg:text-base">
                  Learn the rules and guidelines for using our platform.
                </p>
              </span>

              <div className="flex h-[60px] min-w-[60px] items-center justify-center rounded-lg bg-button">
                <Image src={termsOfService} alt="" />
              </div>
            </CardHeader>
            <CardFooter>
              <PrimaryButton
                className="h-8 min-w-fit px-4 *:font-[400]"
                size={"sm"}
              >
                Show
              </PrimaryButton>
            </CardFooter>
          </Card>

          <Card className="flex flex-col gap-8 rounded-3xl border-none p-8 *:p-0">
            <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 p-0">
              <span className="flex flex-col gap-2">
                <h2 className="font-[600] md:text-base lg:text-lg">
                  Policy Privacy
                </h2>
                <p className="font-[400] text-muted-text md:text-sm lg:text-base">
                  Understand how we collect, use, and protect your data.
                </p>
              </span>

              <div className="flex h-[60px] min-w-[60px] items-center justify-center rounded-lg bg-button">
                <Image src={policyPrivacy} alt="" />
              </div>
            </CardHeader>
            <CardFooter>
              <PrimaryButton
                className="h-8 min-w-fit px-4 *:font-[400]"
                size={"sm"}
              >
                Show
              </PrimaryButton>
            </CardFooter>
          </Card>
        </div>

        <Card
          style={{
            background:
              "linear-gradient(152.84deg, #0A6EBE 16.66%, #0984E7 38.52%, #098EFA 69.54%, #0A6EBE 102.08%)",
          }}
          className="flex grow flex-col rounded-3xl border-none p-8 pr-4 *:p-0"
        >
          <CardContent className="relative flex h-full flex-row justify-between gap-4 space-y-0 p-0 *:text-white">
            <span className="flex w-[422px] flex-col gap-2">
              <h1 className="text-3xl font-[600] md:text-2xl lg:text-[32px]">
                Transparency & Trust:
                <br />
                Our Policies
              </h1>
              <p className="z-10 font-[400] md:text-sm lg:text-base">
                Your privacy and security matter to us. Review our terms and
                policies to understand how we protect your data and ensure a
                safe experience on our platform.
              </p>
            </span>

            <Image
              className="absolute right-0 mix-blend-multiply md:size-[180px] lg:size-[200px]"
              src={astronaut}
              alt=""
            />
          </CardContent>
        </Card>
      </div>
    </TabsContent>
  );
}
