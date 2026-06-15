import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import WrongButton from "@/components/app-ui/common/buttons/wrong-button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { TabsContent } from "@/components/ui/tabs";
import legalBg from "@/svg/legal-bg.svg";
import Image from "next/image";
import ReasonSelect from "./settings-ui/reason-select";

export default function AccountManagementTab() {
  return (
    <TabsContent
      value="account-management"
      className="relative !m-0 mb-0.5 flex h-full w-full flex-col items-center rounded-tl-4xl pt-8 data-[state=inactive]:hidden"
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

      <div className="relative flex h-fit w-full flex-col gap-6 pl-8">
        <div className="flex flex-col items-center gap-6 pb-3 pt-8">
          <span className="flex flex-col items-center gap-3">
            <h1 className="font-[600] leading-10 md:text-[36px] lg:text-[40px]">
              Account Management
            </h1>
          </span>
        </div>

        <Card
          style={{
            background:
              "linear-gradient(137.18deg, rgba(9, 142, 250, 0.1) 17.01%, rgba(255, 255, 255, 0.023) 41.21%, rgba(255, 255, 255, 0.0675) 59.43%, rgba(9, 142, 250, 0.1) 79.86%),linear-gradient(0deg, #FFFFFF, #FFFFFF)",
          }}
          className="mt-3 flex flex-col rounded-3xl border-none p-8 shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D] *:p-0 md:gap-4 lg:gap-6"
        >
          <CardHeader>
            <h2 className="font-[600] md:text-base lg:text-lg">
              Account deactivation
            </h2>
          </CardHeader>
          <CardContent className="relative flex flex-row items-center justify-between space-y-0 p-0 md:gap-3 lg:gap-4">
            <span className="flex flex-col md:gap-3 lg:gap-4">
              <h2 className="font-[600] md:text-base lg:text-lg">
                What happens when you deactivate your account?
              </h2>
              <ul className="md:text-smlg:md:text-sm flex flex-col gap-1 font-[400] text-muted-text *:flex lg:text-base">
                <li>
                  <span className="px-2.5">•</span>
                  <p>
                    Your profile and Ads won't be shown on Shutafim anymore.
                  </p>
                </li>
                <li>
                  <span className="px-2.5">•</span>
                  <p>Active orders will be cancelled.</p>
                </li>
                <li>
                  <span className="px-2.5">•</span>
                  <p>You won't be able to re-activate your Ads.</p>
                </li>
              </ul>
            </span>
          </CardContent>

          <CardFooter className="flex flex-col items-start md:gap-3 lg:gap-4">
            <h2 className="font-[600] md:text-base lg:text-lg">
              I’m leaving because...
            </h2>
            <div className="flex w-full gap-4">
              <ReasonSelect />
              <PrimaryButton className="min-w-48 px-0 font-[400]">
                Deactivate Account
              </PrimaryButton>
            </div>
          </CardFooter>
        </Card>

        <Card
          style={{
            background:
              "linear-gradient(137.18deg, rgba(255, 131, 131, 0.1) 17.01%, rgba(255, 255, 255, 0.023) 41.21%, rgba(255, 255, 255, 0.0675) 59.43%, rgba(255, 131, 131, 0.1) 79.86%),linear-gradient(0deg, #FFFFFF, #FFFFFF)",
          }}
          className="flex flex-col rounded-3xl border-none p-8 shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D] *:p-0 md:gap-4 lg:gap-6"
        >
          <CardHeader>
            <h2 className="font-[600] md:text-base lg:text-lg">
              Account deletion
            </h2>
          </CardHeader>
          <CardContent className="relative flex flex-row items-center justify-between space-y-0 p-0 md:gap-3 lg:gap-4">
            <span className="flex flex-col md:gap-3 lg:gap-4">
              <h2 className="font-[600] md:text-base lg:text-lg">
                What happens when you deactivate your account?
              </h2>
              <ul className="flex flex-col gap-1 text-base font-[400] text-muted-text *:flex">
                <li>
                  <span className="px-2.5">•</span>
                  <p>
                    Your profile and Ads won't be shown on Shutafim anymore.
                  </p>
                </li>
                <li>
                  <span className="px-2.5">•</span>
                  <p>Active orders will be cancelled.</p>
                </li>
                <li>
                  <span className="px-2.5">•</span>
                  <p>You won't be able to re-activate your Ads.</p>
                </li>
              </ul>
            </span>
          </CardContent>

          <CardFooter className="flex flex-col items-start md:gap-3 lg:gap-4">
            <h2 className="font-[600] md:text-base lg:text-lg">
              I’m leaving because...
            </h2>
            <div className="flex w-full gap-4">
              <ReasonSelect />
              <WrongButton className="min-w-48 px-0 font-[400]">
                Delete Account
              </WrongButton>
            </div>
          </CardFooter>
        </Card>
      </div>
    </TabsContent>
  );
}
