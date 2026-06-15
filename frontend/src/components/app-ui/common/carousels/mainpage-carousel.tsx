"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import intro from "@/svg/intro.svg";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { HTMLAttributes, useEffect, useState } from "react";

export function MainpageCarousel({ ...rest }: HTMLAttributes<HTMLDivElement>) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <div
      {...rest}
      className={cn(
        "flex w-full rounded-3xl shadow-[0px_32px_32px_0px_rgba(0,_0,_0,_0.04)]",
        rest.className,
      )}
    >
      <picture className="flex max-w-[270px] items-center justify-center rounded-bl-3xl rounded-tl-3xl bg-gradient-to-br from-[rgba(9,_139,_248,_0.6)] from-[4.52%] via-[rgba(183,_222,_247,_0.6)] via-[36.58%] to-[rgba(8,_22,_43,_0.6)] to-[103.17%] md:max-w-0 lg:max-w-[200px] xl:min-w-[270px]">
        <Image
          src={intro}
          alt="intro"
          width={0}
          height={0}
          className="lg:h-3/5 xl:h-4/5 xl:object-cover"
        />
      </picture>

      <Carousel
        opts={{ loop: true }}
        plugins={[
          Autoplay({
            delay: 5000,
          }),
        ]}
        setApi={setApi}
        orientation="vertical"
        className="flex grow flex-col justify-center overflow-hidden bg-white *:w-full md:rounded-3xl lg:rounded-bl-none lg:rounded-br-3xl lg:rounded-tl-none lg:rounded-tr-3xl"
      >
        <CarouselContent className="mt-0 max-h-[305px] grow rounded-3xl *:px-8 *:py-6">
          <CarouselItem className="flex min-h-[305px] grow flex-col gap-3">
            <h1 className="whitespace-pre-wrap font-poppins text-4xl font-[600]">
              {`Rumeitin and how \ndoes it affect rent?`}
            </h1>
            <ol className="list-disc whitespace-pre-wrap pl-6 font-poppins text-[16px] font-[400] leading-[26px] text-muted-text">
              <li>{`Helps tenants make more informed \ndecisions.`}</li>
              <li>{`High ratings can allow landlords to charge \nhigher prices.`}</li>
              <li>
                {`Landlords seek to improve their services to \nincrease ratings.`}
              </li>
            </ol>
          </CarouselItem>
          <CarouselItem className="flex min-h-[305px] grow flex-col gap-3">
            <h1 className="whitespace-pre-wrap font-poppins text-4xl font-[600]">
              {`Rumeitin and how \ndoes it affect rent?`}
            </h1>
            <ol className="list-disc whitespace-pre-wrap pl-6 font-poppins text-[16px] font-[400] leading-[26px] text-muted-text">
              <li>{`Helps tenants make more informed \ndecisions.`}</li>
              <li>{`High ratings can allow landlords to charge \nhigher prices.`}</li>
              <li>
                {`Landlords seek to improve their services to \nincrease ratings.`}
              </li>
            </ol>
          </CarouselItem>
          <CarouselItem className="flex min-h-[305px] grow flex-col gap-3">
            <h1 className="whitespace-pre-wrap font-poppins text-4xl font-[600]">
              {`Rumeitin and how \ndoes it affect rent?`}
            </h1>
            <ol className="list-disc whitespace-pre-wrap pl-6 font-poppins text-[16px] font-[400] leading-[26px] text-muted-text">
              <li>{`Helps tenants make more informed \ndecisions.`}</li>
              <li>{`High ratings can allow landlords to charge \nhigher prices.`}</li>
              <li>
                {`Landlords seek to improve their services to \nincrease ratings.`}
              </li>
            </ol>
          </CarouselItem>
        </CarouselContent>

        <div className="absolute right-[15px] flex !w-[10px] flex-col items-center justify-center gap-2 *:h-1.5 *:w-1.5 *:rounded-full *:bg-[#B8E0F7] *:transition-all *:duration-300">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={`scroll-button-${index}`}
              onClick={() => api?.scrollTo(index)}
              className={cn(
                current === index &&
                  "!h-[10px] !w-[10px] !bg-gradient-to-t from-primary from-[60.85%] to-primary-background to-[213.41%]",
              )}
            />
          ))}
        </div>
      </Carousel>
    </div>
  );
}
