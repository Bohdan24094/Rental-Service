import {
  Accordion,
  AccordionContent,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AccordionItem } from "@radix-ui/react-accordion";
import Image from "next/image";
import bgImage from "@/svg/our-features-bg.svg";
import { Ban, Radar, Search, UserCircle, UserCircle2 } from "lucide-react";

export default function FAQs() {
  return (
    <div className="relative flex h-full w-full gap-9 overflow-y-scroll rounded-tl-4xl !pb-2 pl-8 pt-8">
      <section className="flex grow flex-col items-center gap-9 rounded-3xl py-8">
        <>
          <Image
            className="fixed right-2 top-[88px] -z-10 h-fit w-[calc(100%-119px)] mix-blend-darken"
            src={bgImage}
            alt=""
          />
          <div
            style={{
              background:
                "radial-gradient(84.78% 82% at 51.53% 18%, rgba(9, 139, 248, 0.3) 0%, rgba(255, 255, 255, 0.3) 62%)",
            }}
            className="fixed -top-[10%] right-2 -z-10 h-screen w-[calc(100%-119px)] opacity-35 mix-blend-darken"
          />
        </>

        <div className="flex flex-col items-center gap-3">
          <h1 className="font-[600] leading-[42px] text-secondary md:text-[36px] lg:text-[40px]">
            Frequently asked questions
          </h1>
          <h2 className="leading-[26px] tracking-wider text-muted-text md:text-sm lg:text-base">
            These are the most commonly asked questions.
          </h2>
        </div>

        <Tabs
          defaultValue="rental"
          className="flex w-full flex-col items-center"
        >
          <TabsList className="m-0 h-fit w-fit grid-cols-4 gap-2 rounded-full bg-transparent bg-white p-1 px-1.5 shadow-[3px_7px_14px_0px_rgba(3,_80,_167,_0.1)] *:rounded-full *:px-4 *:py-[10px] *:text-sm *:text-secondary data-[state=active]:*:bg-secondary-foreground data-[state=active]:*:text-white data-[state=active]:*:shadow-[0px_0px_1px_0px_#0000001A,0px_2px_2px_0px_#00000017,0px_4px_2px_0px_#0000000D,0px_7px_3px_0px_#00000003]">
            <TabsTrigger className="" value="rental">
              Rental
            </TabsTrigger>
            <TabsTrigger value="sublet">Sublet</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="rights-and-responsibilities">
              Rights and Responsibilities
            </TabsTrigger>
          </TabsList>

          <div className="h-[calc(100vh-324px)] w-full rounded-b-3xl">
            <TabsContent
              value="rental"
              className="m-0 grid h-fit grid-cols-2 grid-rows-1 gap-8 pb-2 pt-9"
            >
              {Array.from({ length: 2 }).map((_, index) => (
                <Accordion
                  type="multiple"
                  key={`acc-${index}`}
                  className="flex w-full flex-col gap-6"
                >
                  <AccordionItem
                    value="item-1"
                    className="gap-6 rounded-3xl bg-white p-6 shadow-[3px_7px_14px_0px_rgba(3,_80,_167,_0.1)]"
                  >
                    <AccordionTrigger className="flex-row-reverse items-center justify-between py-1.5 text-start">
                      <div className="flex items-center gap-4">
                        <Search size={21} />
                        <span>Finding a stay that’s right for you</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="mt-6 p-0 leading-6 tracking-wider text-muted-text">
                      A rental agreement is a contract in which the landlord
                      allows the tenant to use property temporarily in exchange
                      for payment. The tenant agrees to use the property
                      responsibly and pay rent on time.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="item-2"
                    className="gap-6 rounded-3xl bg-white p-6 shadow-[0px_15px_34px_0px_#00000010,_0px_62px_62px_0px_#00000010]"
                  >
                    <AccordionTrigger className="flex-row-reverse items-center justify-between py-1.5 text-start">
                      <div className="flex items-center gap-4">
                        <Ban size={21} />
                        <span>How cancellations work</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="mt-6 p-0 leading-6 tracking-wider text-muted-text">
                      A rental agreement is a contract in which the landlord
                      allows the tenant to use property temporarily in exchange
                      for payment. The tenant agrees to use the property
                      responsibly and pay rent on time.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="item-3"
                    className="gap-6 rounded-3xl bg-white p-6 shadow-[0px_15px_34px_0px_#00000010,_0px_62px_62px_0px_#00000010]"
                  >
                    <AccordionTrigger className="flex-row-reverse items-center justify-between py-1.5 text-start">
                      <div className="flex items-center gap-4">
                        <UserCircle2 size={21} />
                        <span>Setting up your account</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="mt-6 p-0 leading-6 tracking-wider text-muted-text">
                      A rental agreement is a contract in which the landlord
                      allows the tenant to use property temporarily in exchange
                      for payment. The tenant agrees to use the property
                      responsibly and pay rent on time.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="item-4"
                    className="gap-6 rounded-3xl bg-white p-6 shadow-[0px_15px_34px_0px_#00000010,_0px_62px_62px_0px_#00000010]"
                  >
                    <AccordionTrigger className="flex-row-reverse items-center justify-between py-1.5 text-start">
                      <div className="flex items-center gap-4">
                        <Radar size={21} />
                        <span>
                          What expenses do tenants and landlords cover?
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="mt-6 p-0 leading-6 tracking-wider text-muted-text">
                      A rental agreement is a contract in which the landlord
                      allows the tenant to use property temporarily in exchange
                      for payment. The tenant agrees to use the property
                      responsibly and pay rent on time.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              ))}
            </TabsContent>

            <TabsContent value="sublet"></TabsContent>
            <TabsContent value="payments"></TabsContent>
            <TabsContent value="rights-and-responsibilities"></TabsContent>
          </div>
        </Tabs>
      </section>
    </div>
  );
}
