"use client";
import {
  StepItem,
  StepperApi,
  StepProps,
} from "@/components/app-ui/common/stepper/stepper";
import { Card, CardHeader } from "@/components/ui/card";
import apartment from "@/images/apartment.png";
import condo from "@/images/condo.png";
import cottage from "@/images/cottage.png";
import duplex from "@/images/duplex.png";
import house from "@/images/house.png";
import { ListingFormContext } from "@/context/create-listing-form-context";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useContext } from "react";

export default function SecondStep({ defaultProps }: StepProps) {
  const stpperApi = useContext(StepperApi);
  const { setValue, UpdateDefultValues } = useContext(ListingFormContext);

  return (
    <StepItem className="relative flex h-full gap-8 *:relative *:cursor-pointer *:rounded-3xl">
      <main className="grid grow grid-cols-2 gap-6 *:rounded-3xl *:border-none *:font-[600] *:shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D] md:*:text-[24.8px] lg:*:text-[32px]">
        <Card
          onClick={() => {
            stpperApi.Next();
            UpdateDefultValues();
            setValue("propertyType", "apartment");
          }}
          className="relative overflow-hidden transition duration-300 hover:bg-secondary hover:text-white"
        >
          <CardHeader>Apartment</CardHeader>
          <Image
            className="absolute bottom-0 right-0 h-[148px] w-[134px]"
            src={apartment}
            alt=""
          />
        </Card>

        <Card
          onClick={() => {
            stpperApi.Next();
            UpdateDefultValues();
            setValue("propertyType", "house");
          }}
          className="relative overflow-hidden transition duration-300 hover:bg-secondary hover:text-white"
        >
          <CardHeader>House</CardHeader>
          <Image
            className="absolute bottom-0 right-0 h-[121px] w-[201px]"
            src={house}
            alt=""
          />
        </Card>

        <Card
          onClick={() => {
            stpperApi.Next();
            UpdateDefultValues();
            setValue("propertyType", "cottage");
          }}
          className="relative overflow-hidden transition duration-300 hover:bg-secondary hover:text-white"
        >
          <CardHeader>Cottage</CardHeader>
          <Image
            className="absolute bottom-0 right-0 h-[108px] w-[208px]"
            src={cottage}
            alt=""
          />
        </Card>

        <Card
          onClick={() => {
            stpperApi.Next();
            UpdateDefultValues();
            setValue("propertyType", "duplex");
          }}
          className="relative overflow-hidden transition duration-300 hover:bg-secondary hover:text-white"
        >
          <CardHeader>Duplex</CardHeader>
          <Image
            className="absolute bottom-0 right-0 h-[101px] w-[194px]"
            src={duplex}
            alt=""
          />
        </Card>

        <Card
          onClick={() => {
            UpdateDefultValues();
            stpperApi.Back();
          }}
          className="relative flex flex-row items-center overflow-hidden transition duration-300 hover:bg-secondary hover:text-white"
        >
          <CardHeader className="flex flex-row items-center gap-2">
            <ArrowLeft size={40} /> <span className="!mt-0">Back</span>
          </CardHeader>
        </Card>

        <Card
          onClick={() => {
            stpperApi.Next();
            UpdateDefultValues();
            setValue("propertyType", "condo");
          }}
          className="relative overflow-hidden transition duration-300 hover:bg-secondary hover:text-white"
        >
          <CardHeader>Condo</CardHeader>
          <Image
            className="absolute bottom-0 right-0 h-[114px] w-[156px]"
            src={condo}
            alt=""
          />
        </Card>
      </main>
    </StepItem>
  );
}
