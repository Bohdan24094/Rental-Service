import { Stepper } from "@/components/app-ui/common/stepper/stepper";
import FirstStep from "./steps/first-step";
import FourthStep from "./steps/fourth-step";
import SecondStep from "./steps/second-step";
import ThirdStep from "./steps/third-step";
import FifthStep from "./steps/fifth-step";
import CreateListingFormContext from "@/context/create-listing-form-context";

export default function CreateListing() {
  return (
    <div className="relative flex h-full w-full gap-[35px] rounded-tl-4xl !pb-2 pl-8 pt-8">
      <CreateListingFormContext>
        <Stepper steps={5}>
          <FirstStep />
          <SecondStep />
          <ThirdStep />
          <FourthStep />
          <FifthStep />
        </Stepper>
      </CreateListingFormContext>
    </div>
  );
}
