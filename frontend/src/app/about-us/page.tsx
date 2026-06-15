import ourFeaturesBg from "@/svg/our-features-bg.svg";
import hearFromOurUsers from "@/svg/hear-from-our-users.svg";
import chatToSupport from "@/svg/chat-to-support.svg";
import onlineRealTimeBotChat from "@/svg/online-real-time-bot-chat.svg";
import logoSimp from "@/images/logo.png";
import mapPin2 from "@/svg/map-pin-2.svg";
import notification from "@/svg/notification.svg";
import communityPic from "@/images/community-pic.png";
import Image from "next/image";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import { Input } from "@/components/ui/input";

export default function ContactUs() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-y-scroll rounded-tl-4xl !pb-2">
      <div className="relative flex h-fit w-full flex-col gap-[27px]">
        <>
          <Image
            className="fixed right-2 top-[88px] -z-10 h-fit w-[calc(100%-119px)] mix-blend-darken"
            src={ourFeaturesBg}
            alt=""
          />
          <div
            style={{
              background:
                "radial-gradient(84.78% 82% at 51.53% 18%, rgba(9, 139, 248, 0.6) 0%, rgba(255, 255, 255, 0.6) 62%)",
            }}
            className="fixed -top-1/4 right-2 -z-10 h-screen w-[calc(100%-119px)] opacity-35 mix-blend-darken"
          />
        </>

        <div className="flex flex-col items-center gap-6 pb-5 pt-8">
          <Image src={logoSimp} alt="" width={45} height={45} />
          <span className="flex flex-col items-center gap-3">
            <h1 className="font-[600] leading-10 md:text-[36px] lg:text-[40px]">
              Contact our friendly team
            </h1>
            <h3 className="font-[400] text-muted-text md:text-sm lg:text-base">
              Let us know how we can help.
            </h3>
          </span>
        </div>

        <div className="grid grid-cols-3 md:gap-6 lg:gap-8">
          <Card className="flex flex-col gap-8 rounded-3xl border-none p-8 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05)]">
            <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 p-0">
              <span className="flex flex-col gap-2">
                <h2 className="font-[600] md:text-base lg:text-lg">
                  Hear from Our Users
                </h2>
                <h4 className="font-[400] text-muted-text md:text-sm lg:text-base">
                  Speak to our friendly team
                </h4>
              </span>

              <div className="flex items-center justify-center rounded-lg bg-button md:h-[50px] md:min-w-[50px] lg:h-[60px] lg:min-w-[60px]">
                <Image
                  className="md:size-6 lg:size-8"
                  src={hearFromOurUsers}
                  alt=""
                />
              </div>
            </CardHeader>
            <CardFooter className="p-0">
              <button className="font-[500] underline underline-offset-2 md:text-xs lg:text-sm">
                jessica.hanson@example.com
              </button>
            </CardFooter>
          </Card>

          <Card className="flex flex-col justify-between gap-8 rounded-3xl border-none p-8 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05)]">
            <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 p-0">
              <span className="flex flex-col gap-2">
                <h2 className="font-[600] md:text-base lg:text-lg">
                  Chat to Support
                </h2>
                <h4 className="font-[400] text-muted-text md:text-sm lg:text-base">
                  We’re here to help
                </h4>
              </span>

              <div className="flex items-center justify-center rounded-lg bg-button md:h-[50px] md:min-w-[50px] lg:h-[60px] lg:min-w-[60px]">
                <Image
                  className="md:size-6 lg:size-8"
                  src={chatToSupport}
                  alt=""
                />
              </div>
            </CardHeader>
            <CardFooter className="p-0">
              <button className="font-[500] underline underline-offset-2 md:text-xs lg:text-sm">
                jessica.hanson@example.com
              </button>
            </CardFooter>
          </Card>

          <Card className="flex flex-col justify-between gap-8 rounded-3xl border-none p-8 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05)]">
            <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 p-0">
              <span className="flex flex-col gap-2">
                <h2 className="font-[600] md:text-base lg:text-lg">
                  Online real-time Bot chat
                </h2>
                <h4 className="font-[400] text-muted-text md:text-sm lg:text-base">
                  Mon-Fre from 8am to 5pm.
                </h4>
              </span>

              <div className="flex items-center justify-center rounded-lg bg-button md:h-[50px] md:min-w-[50px] lg:h-[60px] lg:min-w-[60px]">
                <Image
                  className="md:size-6 lg:size-8"
                  src={onlineRealTimeBotChat}
                  alt=""
                />
              </div>
            </CardHeader>
            <CardFooter className="p-0">
              <button className="font-[500] underline underline-offset-2 md:text-xs lg:text-sm">
                (671) 555-0110
              </button>
            </CardFooter>
          </Card>

          <Card className="flex flex-col justify-between gap-8 rounded-3xl border-none p-8 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05)]">
            <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 p-0">
              <span className="flex flex-col gap-2">
                <h2 className="font-[600] md:text-base lg:text-lg">
                  Partnering with us
                </h2>
                <h4 className="font-[400] text-muted-text md:text-sm lg:text-base">
                  Partner with us and grow your business with new opportunities!
                </h4>
              </span>

              <div className="flex items-center justify-center rounded-lg bg-button md:h-[50px] md:min-w-[50px] lg:h-[60px] lg:min-w-[60px]">
                <Image
                  className="md:size-6 lg:size-8"
                  src={onlineRealTimeBotChat}
                  alt=""
                />
              </div>
            </CardHeader>
            <CardFooter className="p-0">
              <PrimaryButton className="w-fit min-w-fit px-6">
                Show
              </PrimaryButton>
            </CardFooter>
          </Card>

          <Card className="flex flex-col justify-between gap-8 rounded-3xl border-none p-8 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05)]">
            <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 p-0">
              <span className="flex flex-col gap-2">
                <h2 className="font-[600] md:text-base lg:text-lg">
                  Stay with us!
                </h2>
                <h4 className="font-[400] text-muted-text md:text-sm lg:text-base">
                  Subscribe for updates, offers & top services!
                </h4>
              </span>

              <div className="flex items-center justify-center rounded-lg bg-button md:h-[50px] md:min-w-[50px] lg:h-[60px] lg:min-w-[60px]">
                <Image
                  className="md:size-6 lg:size-8"
                  src={notification}
                  alt=""
                />
              </div>
            </CardHeader>
            <CardFooter className="gap-2 p-0">
              <PrimaryButton className="w-fit min-w-fit px-6">
                Join
              </PrimaryButton>
              <Input
                className="rounded-full border-none bg-button px-4 placeholder:text-[rgba(176,_176,_176,_1)]"
                placeholder="Your Email"
                type="email"
              />
            </CardFooter>
          </Card>

          <Card className="flex flex-col justify-between gap-8 rounded-3xl border-none p-8 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05)]">
            <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 p-0">
              <span className="flex flex-col gap-2">
                <h2 className="font-[600] md:text-base lg:text-lg">
                  Mailing Address
                </h2>
                <h4 className="font-[400] text-muted-text md:text-sm lg:text-base">
                  Grammarly, 548 Market Street, #35410, San Francisco, CA 94104
                </h4>
              </span>

              <div className="flex items-center justify-center rounded-lg bg-button md:h-[50px] md:min-w-[50px] lg:h-[60px] lg:min-w-[60px]">
                <Image className="md:size-6 lg:size-8" src={mapPin2} alt="" />
              </div>
            </CardHeader>
            <CardFooter className="p-0">
              <PrimaryButton className="w-fit min-w-fit px-6">
                Visit
              </PrimaryButton>
            </CardFooter>
          </Card>
        </div>

        <div className="grid grid-cols-2 gap-6 *:shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05)]">
          <Card className="flex flex-row rounded-2xl border-none bg-white p-0">
            <CardHeader className="py-1 pl-1 pr-0">
              <Image src={communityPic} alt="" />
            </CardHeader>
            <CardFooter className="flex grow flex-col items-start justify-center gap-1 px-3 py-0">
              <h2 className="font-[600] md:text-sm lg:text-base">
                Our community policies
              </h2>
              <span className="font-[400] text-muted-text md:text-xs lg:text-sm">
                How we build a foundation of trust.
              </span>
            </CardFooter>
          </Card>

          <Card className="flex flex-row rounded-2xl border-none bg-white p-0">
            <CardHeader className="py-1 pl-1 pr-0">
              <Image src={communityPic} alt="" />
            </CardHeader>
            <CardFooter className="flex grow flex-col items-start justify-center gap-1 px-3 py-0">
              <h2 className="font-[600] md:text-sm lg:text-base">
                Safety tips and guidelines
              </h2>
              <span className="font-[400] text-muted-text md:text-xs lg:text-sm">
                Resources to help travelers stay safe.
              </span>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
