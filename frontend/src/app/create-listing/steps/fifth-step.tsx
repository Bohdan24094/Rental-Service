"use client";
import DarkButton from "@/components/app-ui/common/buttons/dark-button";
import PrimaryButton from "@/components/app-ui/common/buttons/primary-button";
import SecondaryButton from "@/components/app-ui/common/buttons/secondary-button";
import { CheckboxItem } from "@/components/app-ui/common/inputs/checkbox-group";
import {
  StepItem,
  StepperApi,
  StepProps,
} from "@/components/app-ui/common/stepper/stepper";
import { Textarea } from "@/components/ui/textarea";
import { ListingFormContext } from "@/context/create-listing-form-context";
import { UtilitiesCovered } from "@/lib/enums/UtilitiesCovered";
import { cn } from "@/lib/utils";
import { useContext, useEffect, useState } from "react";
import CurrencyInput from "react-currency-input-field";
import ListingFormTitle from "./steps-ui/listening-title";
import PhotosDragAndDrop from "./steps-ui/photo-picker/drag-and-drop";

export default function FifthStep({ defaultProps }: StepProps) {
  const stpperApi = useContext(StepperApi);
  const [key, setKey] = useState(+new Date());
  const [guarantor, setGuarantor] = useState<boolean>(false);
  const [photosList, setPhotosList] = useState<Array<File>>([]);
  const [utilitiesCovered, setUtilitiesCovered] = useState<Array<string>>([]);

  const {
    trigger,
    setValue,
    register,
    clearErrors,
    UpdateDefultValues,
    formState: { errors },
  } = useContext(ListingFormContext);

  useEffect(() => {
    setValue("photosList", photosList);
    clearErrors("photosList");
  }, [photosList]);

  useEffect(() => setValue("guarantor", guarantor), [guarantor]);

  useEffect(
    () => setValue("utilitiesCovered", utilitiesCovered),
    [utilitiesCovered],
  );

  useEffect(() => {
    if (defaultProps) {
      defaultProps.guarantor && setGuarantor(defaultProps.guarantor);
      defaultProps.utilitiesCovered &&
        setUtilitiesCovered(
          defaultProps.utilitiesCovered.map(
            (utilitieCovered) => UtilitiesCovered[Number(utilitieCovered)],
          ),
        );
      defaultProps.photosList && setPhotosList(defaultProps.photosList);
      setKey(+new Date());
    }
  }, [defaultProps]);

  return (
    <StepItem className="relative flex h-full gap-8 *:relative *:flex *:cursor-pointer *:flex-col *:overflow-hidden *:rounded-3xl *:bg-white *:shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D,0px_139px_83px_0px_#00000008,0px_246px_99px_0px_#00000003]">
      <main className="flex grow flex-col gap-6 p-6">
        <section className="relative flex h-[calc(100%-64px)] grow gap-6">
          <div className="flex w-2/3 grow grid-cols-1 grid-rows-[auto_auto] flex-col gap-4">
            <div className="flex flex-col gap-[10px]">
              <ListingFormTitle>Photos *</ListingFormTitle>
              <PhotosDragAndDrop
                defaultList={photosList}
                error={Boolean(errors.photosList?.message)}
                onChange={(list) => {
                  setPhotosList(
                    list
                      .map((item) => item.file)
                      .filter((file) => file !== undefined),
                  );
                }}
              />
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-[10px]">
              <div className="grid grid-cols-2 gap-[10px]">
                <div className="flex flex-col gap-[10px]">
                  <ListingFormTitle>Price *</ListingFormTitle>
                  <label
                    className={cn(
                      "flex w-full items-center rounded-md border border-input bg-background px-3 py-2 md:h-8 md:text-xs lg:h-10 lg:text-sm",
                      errors.price?.message &&
                        "border-red-300 bg-red-100 !ring-red-400 transition-all *:text-red-600",
                    )}
                  >
                    <CurrencyInput
                      suffix={"₪"}
                      maxLength={6}
                      decimalsLimit={2}
                      placeholder="price"
                      defaultValue={defaultProps?.price}
                      className={cn(
                        "field-sizing-content bg-transparent outline-none placeholder:text-muted-foreground",
                        errors.price?.message && "placeholder:text-red-600",
                      )}
                      onValueChange={(value, name, values) => {
                        setValue("price", Number(value));
                        if (value?.length) clearErrors("price");
                        else trigger("price");
                      }}
                    />
                    <span className="whitespace-pre text-muted-foreground">
                      {" "}
                      / month
                    </span>
                  </label>
                </div>

                <div className="flex flex-col gap-[10px]">
                  <ListingFormTitle>Deposit</ListingFormTitle>
                  <label className="flex w-full rounded-md border border-input bg-background px-3 py-2 md:h-8 md:text-xs lg:h-10 lg:text-sm">
                    <CurrencyInput
                      suffix={"₪"}
                      maxLength={7}
                      decimalsLimit={2}
                      placeholder="Desopit"
                      defaultValue={defaultProps?.deposit}
                      className="field-sizing-content bg-transparent outline-none placeholder:text-muted-foreground"
                      onValueChange={(value, name, values) =>
                        setValue("deposit", Number(value))
                      }
                    />
                  </label>
                </div>

                <div className="col-start-1 col-end-3 flex flex-col gap-[10px]">
                  <ListingFormTitle>
                    Guarantor for the apartment
                  </ListingFormTitle>
                  <CheckboxItem
                    value="required"
                    className="w-fit"
                    key={`guarantor-${key}`}
                    defaultActive={guarantor}
                    onBooleanChange={setGuarantor}
                  >
                    Required
                  </CheckboxItem>
                </div>
              </div>

              <div className="flex flex-col gap-[10px]">
                <ListingFormTitle>
                  Utilities Covered by Landlord
                </ListingFormTitle>
                <div
                  key={`utilities-covered-${key}`}
                  className="grid grid-cols-2 gap-x-1 gap-y-2"
                >
                  <CheckboxItem
                    value="water"
                    onChange={setUtilitiesCovered}
                    defaultActive={utilitiesCovered.includes("water")}
                  >
                    Water
                  </CheckboxItem>
                  <CheckboxItem
                    value="electricity"
                    onChange={setUtilitiesCovered}
                    defaultActive={utilitiesCovered.includes("electricity")}
                  >
                    Electricity
                  </CheckboxItem>
                  <CheckboxItem
                    value="gas"
                    onChange={setUtilitiesCovered}
                    defaultActive={utilitiesCovered.includes("gas")}
                  >
                    Gas
                  </CheckboxItem>
                  <CheckboxItem
                    value="taxes"
                    onChange={setUtilitiesCovered}
                    defaultActive={utilitiesCovered.includes("taxes")}
                  >
                    Taxes
                  </CheckboxItem>
                  {/* <CheckboxItem className="col-start-1 col-end-3" value="gym">
                    All Included
                  </CheckboxItem> */}
                </div>
              </div>
            </div>
          </div>

          <div className="flex w-1/3 flex-col gap-[10px]">
            <div className="flex grow flex-col gap-[10px]">
              <ListingFormTitle>Description</ListingFormTitle>
              <Textarea
                {...register("description")}
                placeholder="Fill in furniture"
                className={cn(
                  "grow resize-none !text-sm",
                  errors.description?.message &&
                    "border-red-300 bg-red-100 !ring-red-400 transition-all placeholder:text-red-600",
                )}
              />
            </div>
          </div>
        </section>

        <footer className="flex justify-between">
          <DarkButton
            onClick={() => {
              UpdateDefultValues();
              stpperApi.Back();
            }}
            className="md:min-w-[128px] lg:min-w-[158px]"
          >
            Back
          </DarkButton>
          <span className="flex gap-4">
            <SecondaryButton className="md:min-w-[128px] lg:min-w-[158px]">
              Save & Exit
            </SecondaryButton>
            <PrimaryButton
              type="submit"
              className="md:min-w-[128px] lg:min-w-[158px]"
            >
              Get Listed
            </PrimaryButton>
          </span>
        </footer>
      </main>
    </StepItem>
  );
}
