import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import checkMark2 from "@/svg/check-mark-2.svg";
import logoSimp from "@/images/logo.png";
import moveInAssistance from "@/svg/move-in-assistance.svg";
import ourFeaturesBg from "@/svg/our-features-bg.svg";
import rentalInsurance from "@/svg/rental-insurance.svg";
import roommateMatching from "@/svg/roommate-matching.svg";
import securePayments from "@/svg/secure-payments.svg";
import Image from "next/image";

export default function OurFeatures() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-y-scroll rounded-tl-4xl !pb-2">
      <div className="relative flex h-fit w-full flex-col gap-[35px]">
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

        <div className="flex flex-col items-center gap-6 pb-3 pt-8">
          <Image src={logoSimp} alt="" width={45} height={45} />
          <span className="flex flex-col items-center gap-3">
            <h1 className="font-[600] leading-10 md:text-[36px] lg:text-[40px]">
              Explore Our Features - Find Roommates Easier!
            </h1>
            <h3 className="font-[400] text-muted-text md:text-sm lg:text-base">
              Discover tools that make finding the perfect roommate effortless.
              Secure, simple, and stress-free!
            </h3>
          </span>
        </div>

        <div className="relative flex flex-col gap-6 overflow-hidden rounded-3xl bg-white p-8 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05)]">
          <Image
            className="absolute bottom-0 right-0"
            src={rentalInsurance}
            alt=""
          />

          <span className="z-10 flex w-3/5 flex-col">
            <div className="flex flex-col gap-3">
              <h2 className="text-[32px] font-[600] leading-9">
                Rental Insurance
              </h2>
              <p className="rounded-3xl bg-white/90 pb-4 pr-4 font-[400] text-muted-text md:text-sm lg:text-base">
                Project yourself and your belongings with rental insurance.
                Accidents happen, but with the right coverage, you can avoid
                unexpected costs. Our platform helps you find affordable and
                reliable insurance options, ensuring peace of mind for you and
                your roommates.
              </p>
            </div>

            <div className="relative flex flex-col gap-4">
              <div className="flex gap-1 font-[400] md:text-sm lg:text-base">
                <Image src={checkMark2} alt="" /> Coverage for personal
                belongings
              </div>

              <div className="flex gap-1 font-[400] md:text-sm lg:text-base">
                <Image src={checkMark2} alt="" /> Protection against damages &
                liabilities
              </div>

              <div className="flex gap-1 font-[400] md:text-sm lg:text-base">
                <Image src={checkMark2} alt="" /> Hassle-free setup and flexible
                plans
              </div>
            </div>
          </span>

          <PrimaryButton className="w-fit px-6">
            Secure Your Rental
          </PrimaryButton>
        </div>

        <div className="relative grid grid-cols-2 gap-8 *:overflow-hidden *:rounded-3xl *:bg-white *:p-8 *:shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05)]">
          <div className="relative flex h-full w-full justify-center">
            <Image
              className="absolute bottom-0 w-full"
              src={roommateMatching}
              alt=""
            />
          </div>

          <div className="flex flex-col gap-6">
            <span className="z-10 flex w-full flex-col gap-4">
              <div className="flex flex-col gap-3">
                <h2 className="text-[32px] font-[600] leading-9">
                  Roommate Matching
                </h2>
                <p className="font-[400] text-muted-text md:text-sm lg:text-base">
                  Finding the perfect roommate has never been easier! Our
                  advanced matching system connects you with like-minded
                  individuals based on lifestyle preferences, budget, and
                  location. Say goodbye to awkward living situations and hello
                  to a stress-free home.
                </p>
              </div>

              <div className="flex gap-1 font-[400] md:text-sm lg:text-base">
                <Image src={checkMark2} alt="" /> Personalized roommate
                suggestions
              </div>

              <div className="flex gap-1 font-[400] md:text-sm lg:text-base">
                <Image src={checkMark2} alt="" /> Verified profiles for safety
              </div>

              <div className="flex gap-1 font-[400] md:text-sm lg:text-base">
                <Image src={checkMark2} alt="" /> Chat and connect before moving
                in
              </div>
            </span>

            <PrimaryButton className="w-fit px-6">
              Find Your Match
            </PrimaryButton>
          </div>
        </div>

        <div className="relative flex flex-col gap-6 overflow-hidden rounded-3xl bg-white p-8 shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05)]">
          <Image
            className="absolute bottom-0 right-0"
            src={securePayments}
            alt=""
          />

          <span className="z-10 flex w-3/5 flex-col">
            <div className="flex flex-col gap-3">
              <h2 className="text-[32px] font-[600] leading-9">
                Secure Payments
              </h2>
              <p className="rounded-3xl bg-white/90 pb-4 pr-4 font-[400] text-muted-text md:text-sm lg:text-base">
                Never worry about late or missed rent payments again! Our secure
                payment system ensures timely transactions, automated reminders,
                and a hassle-free way to split rent with roommates. Keep
                everything organized and stress-free.
              </p>
            </div>

            <div className="relative flex flex-col gap-4">
              <div className="flex gap-1 font-[400] md:text-sm lg:text-base">
                <Image src={checkMark2} alt="" /> Automatic rent reminders
              </div>

              <div className="flex gap-1 font-[400] md:text-sm lg:text-base">
                <Image src={checkMark2} alt="" /> Safe & secure transactions
              </div>

              <div className="flex gap-1 font-[400] md:text-sm lg:text-base">
                <Image src={checkMark2} alt="" /> Easy rent splitting with
                roommates
              </div>
            </div>
          </span>

          <PrimaryButton className="w-fit px-6">
            Pay Rent Securely
          </PrimaryButton>
        </div>

        <div className="relative grid grid-cols-2 gap-8 *:overflow-hidden *:rounded-3xl *:bg-white *:p-8 *:shadow-[0px_15px_34px_0px_rgba(0,_0,_0,_0.05)]">
          <div className="relative flex h-full w-full justify-center">
            <Image
              className="absolute bottom-0 w-full"
              src={moveInAssistance}
              alt=""
            />
          </div>

          <div className="flex flex-col gap-6">
            <span className="z-10 flex w-full flex-col gap-4">
              <div className="flex flex-col gap-3">
                <h2 className="text-[32px] font-[600] leading-9">
                  Move-In Assistance
                </h2>
                <p className="font-[400] text-muted-text md:text-sm lg:text-base">
                  Moving can be overwhelming, but we’ve got you covered! From
                  finding professional movers to setting up utilities, our
                  platform provides everything you need for a smooth transition
                  into your new home.
                </p>
              </div>

              <div className="flex gap-1 font-[400] md:text-sm lg:text-base">
                <Image src={checkMark2} alt="" /> Trusted moving services
              </div>

              <div className="flex gap-1 font-[400] md:text-sm lg:text-base">
                <Image src={checkMark2} alt="" /> Utility setup assistance
              </div>

              <div className="flex gap-1 font-[400] md:text-sm lg:text-base">
                <Image src={checkMark2} alt="" /> Stress-free move-in experience
              </div>
            </span>

            <PrimaryButton className="w-fit px-6">Plan Your Move</PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}
