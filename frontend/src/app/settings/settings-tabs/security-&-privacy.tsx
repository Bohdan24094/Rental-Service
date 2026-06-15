import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { TabsContent } from "@/components/ui/tabs";
import legalBg from "@/svg/legal-bg.svg";
import computer from "@/svg/computer.svg";
import mobile from "@/svg/mobile.svg";
import peapleTest1 from "@/images/peaple-test-1.png";
import peapleTest2 from "@/images/peaple-test-2.png";
import peapleTest3 from "@/images/peaple-test-3.png";
import Image from "next/image";
import SecondaryButton from "@/components/app-ui/common/buttons/secondary-button";
import { useEffect, useRef, useState } from "react";

export default function SecurityAndPrivacy() {
  const [peopleReach, setPeopleReach] = useState(true);

  return (
    <TabsContent
      value="security-&-privacy"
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
              Security & Privacy
            </h1>
          </span>
        </div>

        <div className="grid grid-cols-3 gap-6 *:flex *:flex-col *:rounded-3xl *:border-none *:p-6 *:shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05)]">
          <Card>
            <CardHeader className="p-0 font-[600] md:text-base lg:text-lg">
              Phone
              <br />
              Verification
            </CardHeader>
            <CardContent className="grow px-0 pb-6 pt-4 font-[400] leading-[26px] text-muted-text md:text-xs lg:text-sm">
              Your phone is not verified with shutafim. Click Edit to change
              your phone number
            </CardContent>
            <CardFooter className="p-0">
              <PrimaryButton className="min-w-0 px-4 *:font-[400] md:h-7 md:text-xs lg:h-[33px] lg:text-sm">
                Verify now
              </PrimaryButton>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader className="p-0 font-[600] md:text-base lg:text-lg">
              Email
              <br />
              Verification
            </CardHeader>
            <CardContent className="grow px-0 pb-6 pt-4 font-[400] leading-[26px] text-muted-text md:text-xs lg:text-sm">
              Your email is not verified with shutafim. Click Edit to change
              your Email
            </CardContent>
            <CardFooter className="p-0">
              <PrimaryButton className="min-w-0 px-4 *:font-[400] md:h-7 md:text-xs lg:h-[33px] lg:text-sm">
                Verify now
              </PrimaryButton>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader className="p-0 font-[600] md:text-base lg:text-lg">
              Two-factor
              <br />
              authentication
            </CardHeader>
            <CardContent className="grow px-0 pb-6 pt-4 font-[400] leading-[26px] text-muted-text md:text-xs lg:text-sm">
              For security, enter a code when logging in from a new device.
              We'll send it via SMS.
            </CardContent>
            <CardFooter className="p-0">
              <Switch
                className="md:h-7 md:w-14 lg:h-[33px] lg:w-[53px]"
                thumbClassName="md:size-5 lg:size-[26px] md:data-[state=checked]:translate-x-[32px] lg:data-[state=checked]:translate-x-[22px] lgdata-[state=unchecked]:translate-x-0.5"
              />
            </CardFooter>
          </Card>
        </div>

        <Card className="shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05) p-8] rounded-3xl border-none">
          <CardHeader className="flex flex-row items-center justify-between p-8">
            <h2 className="p-0 font-[600] md:text-base lg:text-lg">
              Connected devices
            </h2>
            <Button className="group relative !m-0 h-fit rounded-full !bg-white p-0 text-muted-text opacity-60 transition-all duration-300 hover:text-primary hover:opacity-100">
              Sign out from All Devices
              <span className="bg-button-muted-text absolute -bottom-[1px] h-[1.5px] w-[0%] rounded-full transition-all duration-300 group-hover:w-full group-hover:bg-primary" />
            </Button>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 p-8 pt-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center">
                  <Image src={computer} alt="" />
                </div>
                <div>
                  <h3 className="font-[600] md:text-sm lg:text-base">
                    Safari 18.3, Mac OS
                  </h3>
                  <span className="font-[400] md:text-xs lg:text-sm">
                    Last Activity Just now, Tel Aviv, TA, Israel
                  </span>
                </div>
              </div>

              <SecondaryButton className="h-[33px]">Sign out</SecondaryButton>
            </div>

            <div className="h-0.5 bg-muted" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center">
                  <Image src={mobile} alt="" />
                </div>
                <div>
                  <h3 className="font-[600] md:text-sm lg:text-base">
                    iPhone, iOS App
                  </h3>
                  <span className="font-[400] md:text-xs lg:text-sm">
                    Last Activity 50 minutes ago, Tel Aviv, TA, Israel
                  </span>
                </div>
              </div>

              <SecondaryButton className="h-[33px]">Sign out</SecondaryButton>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05) p-8] rounded-3xl border-none">
          <CardHeader className="flex flex-row items-center justify-between p-8">
            <h1 className="p-0 font-[600] md:text-[26px] lg:text-4xl">
              Account privacy
            </h1>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 p-8 pt-0">
            <div className="flex flex-col gap-2">
              <h2 className="p-0 font-[600] md:text-base lg:text-lg">
                How People can reach you
              </h2>

              <div className="flex flex-col gap-4 rounded-2xl border-2 border-muted p-6">
                <div className="flex items-center justify-between">
                  <span className="font-[400] md:text-sm lg:text-base">
                    Message
                  </span>
                  <Switch
                    checked={peopleReach}
                    onCheckedChange={(e) => setPeopleReach(e)}
                    className="md:h-7 md:w-14 lg:h-[33px] lg:w-[53px]"
                    thumbClassName="md:size-5 lg:size-[26px] md:data-[state=checked]:translate-x-[32px] lg:data-[state=checked]:translate-x-[22px] lgdata-[state=unchecked]:translate-x-0.5"
                  />
                </div>

                <div className="h-0.5 bg-muted" />

                <div className="flex items-center justify-between">
                  <span className="font-[400] md:text-sm lg:text-base">
                    Phone calls
                  </span>
                  <Switch
                    checked={!peopleReach}
                    onCheckedChange={(e) => setPeopleReach(!e)}
                    className="md:h-7 md:w-14 lg:h-[33px] lg:w-[53px]"
                    thumbClassName="md:size-5 lg:size-[26px] md:data-[state=checked]:translate-x-[32px] lg:data-[state=checked]:translate-x-[22px] lgdata-[state=unchecked]:translate-x-0.5"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="p-0 font-[600] md:text-base lg:text-lg">
                Who can see your phone number
              </h2>

              <div className="flex flex-col gap-4 rounded-2xl border-2 border-muted p-6">
                <div className="flex items-center justify-between">
                  <span className="font-[400] md:text-sm lg:text-base">
                    Everybody, even not verified user
                  </span>
                  <Switch
                    className="md:h-7 md:w-14 lg:h-[33px] lg:w-[53px]"
                    thumbClassName="md:size-5 lg:size-[26px] md:data-[state=checked]:translate-x-[32px] lg:data-[state=checked]:translate-x-[22px] lgdata-[state=unchecked]:translate-x-0.5"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="p-0 font-[600] md:text-base lg:text-lg">
                Who can message you
              </h2>

              <div className="flex flex-col gap-4 rounded-2xl border-2 border-muted p-6">
                <div className="flex items-center justify-between">
                  <span className="font-[400] md:text-sm lg:text-base">
                    Everybody, even unauthorized users
                  </span>
                  <Switch
                    className="md:h-7 md:w-14 lg:h-[33px] lg:w-[53px]"
                    thumbClassName="md:size-5 lg:size-[26px] md:data-[state=checked]:translate-x-[32px] lg:data-[state=checked]:translate-x-[22px] lgdata-[state=unchecked]:translate-x-0.5"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="p-0 font-[600] md:text-base lg:text-lg">
                Who can see you’re online
              </h2>

              <div className="flex flex-col gap-4 rounded-2xl border-2 border-muted p-6">
                <div className="flex items-center justify-between">
                  <span className="font-[400] md:text-sm lg:text-base">
                    Show activity status
                  </span>
                  <Switch
                    className="md:h-7 md:w-14 lg:h-[33px] lg:w-[53px]"
                    thumbClassName="md:size-5 lg:size-[26px] md:data-[state=checked]:translate-x-[32px] lg:data-[state=checked]:translate-x-[22px] lgdata-[state=unchecked]:translate-x-0.5"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="p-0 font-[600] md:text-base lg:text-lg">
                Who can see you’re last seen
              </h2>

              <div className="flex flex-col gap-4 rounded-2xl border-2 border-muted p-6">
                <div className="flex items-center justify-between">
                  <span className="font-[400] md:text-sm lg:text-base">
                    Show last seen status
                  </span>
                  <Switch
                    className="md:h-7 md:w-14 lg:h-[33px] lg:w-[53px]"
                    thumbClassName="md:size-5 lg:size-[26px] md:data-[state=checked]:translate-x-[32px] lg:data-[state=checked]:translate-x-[22px] lgdata-[state=unchecked]:translate-x-0.5"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05) p-8] rounded-3xl border-none">
          <CardHeader className="flex flex-col gap-4 p-8">
            <div className="flex flex-row items-center justify-between">
              <h1 className="p-0 font-[600] md:text-[26px] lg:text-4xl">
                Blocked account
              </h1>

              <Button className="group relative !m-0 h-fit rounded-full !bg-white p-0 text-muted-text opacity-60 transition-all duration-300 hover:text-primary hover:opacity-100">
                View all
                <span className="bg-button-muted-text absolute -bottom-[1px] h-[1.5px] w-[0%] rounded-full transition-all duration-300 group-hover:w-full group-hover:bg-primary" />
              </Button>
            </div>

            <span className="font-[400] tracking-wider text-muted-text md:text-sm lg:text-base">
              You can block people anytime from their profiles.
            </span>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 p-8 pt-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center">
                  <Image src={peapleTest1} alt="" />
                </div>
                <div>
                  <h3 className="font-[600] md:text-sm lg:text-base">
                    Darlene Robertson
                  </h3>
                  <span className="font-[400] md:text-xs lg:text-sm">
                    3891 Ranchview Dr. Richardson, California 62639
                  </span>
                </div>
              </div>

              <SecondaryButton className="h-[33px]">Unlock</SecondaryButton>
            </div>

            <div className="h-0.5 bg-muted" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center">
                  <Image src={peapleTest2} alt="" />
                </div>
                <div>
                  <h3 className="font-[600] md:text-sm lg:text-base">
                    Jacob Jones
                  </h3>
                  <span className="font-[400] md:text-xs lg:text-sm">
                    6391 Elgin St. Celina, Delaware 10299
                  </span>
                </div>
              </div>

              <SecondaryButton className="h-[33px]">Unlock</SecondaryButton>
            </div>

            <div className="h-0.5 bg-muted" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center">
                  <Image src={peapleTest3} alt="" />
                </div>
                <div>
                  <h3 className="font-[600] md:text-sm lg:text-base">
                    Kathryn Murphy
                  </h3>
                  <span className="font-[400] md:text-xs lg:text-sm">
                    2715 Ash Dr. San Jose, South Dakota 83475
                  </span>
                </div>
              </div>

              <SecondaryButton className="h-[33px]">Unlock</SecondaryButton>
            </div>
          </CardContent>
        </Card>
      </div>
    </TabsContent>
  );
}
