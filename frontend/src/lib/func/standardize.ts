import { OnlineTour } from "../enums/OnlineTour";
import { Shelter } from "../enums/Shelter";
import { RentalType } from "../enums/RentalType";
import { PropertyType } from "../enums/PropertyType";
import { ContactMethod } from "../enums/ContactMethod";
import { Rules } from "../enums/Rules";
import { UtilitiesCovered } from "../enums/UtilitiesCovered";
import { Amenities } from "../enums/Amenities";
import { Agent } from "../enums/Agent";

export default function StandardizeListingFormValues(data: any) {
  const newData = {
    ...data,
    onlineTour:
      typeof data.onlineTour === "string"
        ? OnlineTour[data.onlineTour]
        : data.onlineTour,
    agentsInvolved:
      typeof data.agentsInvolved === "string"
        ? Agent[data.agentsInvolved]
        : data.agentsInvolved,
    shelter:
      typeof data.shelter === null
        ? 3
        : typeof data.shelter === "string"
          ? Shelter[data.shelter]
          : data.shelter,
    rentalType:
      typeof data.rentalType === "string"
        ? RentalType[data.rentalType]
        : data.rentalType,
    checkInDate: data?.checkInDate
      ? new Date(data.checkInDate).toISOString()
      : undefined,
    propertyType:
      typeof data.propertyType === "string"
        ? PropertyType[data.propertyType]
        : data.propertyType,
    contactMethod:
      typeof data.contactMethod === "string"
        ? ContactMethod[data.contactMethod]
        : data.contactMethod,
    rules: data?.rules
      ? data.rules.map((rule: keyof typeof Rules) =>
          typeof rule === "string" ? Rules[rule] : rule,
        )
      : undefined,
    utilitiesCovered: data?.utilitiesCovered
      ? data.utilitiesCovered.map((type: keyof typeof UtilitiesCovered) =>
          typeof type === "string" ? UtilitiesCovered[type] : type,
        )
      : undefined,
    amenities: data?.amenities
      ? data.amenities.map((amenitie: keyof typeof Amenities) =>
          typeof amenitie === "string" ? Amenities[amenitie] : amenitie,
        )
      : undefined,
  };

  return newData;
}
