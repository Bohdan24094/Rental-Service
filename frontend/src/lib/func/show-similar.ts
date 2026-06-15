import { ListingReturnProps } from "@/types/api";
import SearchUrlFromFiltersForm from "./search-url-from-filters-form";

export default function ShowSimilar({
  type,
  props,
}: {
  props: ListingReturnProps;
  type?: "default" | "extended";
}) {
  const BaseSearchProps = {
    Location: props.location,
    RentalType: props.rentalType,
    PropertyType: props.propertyType,

    AreaMin: Math.round(props.areaM2 * 0.8),
    AreaMax: Math.round(props.areaM2 * 1.2),

    PriceMin: Math.round((props.price / 100) * 0.8) * 100,
    PriceMax: Math.round((props.price / 100) * 1.2) * 100,

    NumberOfRoomsMin:
      props.numberOfRooms - 1 === 0 ? 1 : props.numberOfRooms - 1,
    NumberOfRoomsMax: props.numberOfRooms >= 6 ? 100 : props.numberOfRooms + 1,

    FloorMin:
      props.floor === 0
        ? props.floor
        : props.floor - 1 >= 7
          ? 7
          : props.floor - 1,

    FloorMax: props.floor >= 7 ? 100 : props.floor + 1,
  };

  switch (type) {
    case "extended":
      return SearchUrlFromFiltersForm({
        data: {
          ...BaseSearchProps,
          Guarantor: props.guarantor,
          AgentsInvolved: props.agentsInvolved,
          CheckInDate: props.checkInDate,
          Shelter: props.shelter,
          Amenities: props.amenities,
          Rules: props.rules,
        },
      } as any);

    default:
      return SearchUrlFromFiltersForm({ data: BaseSearchProps } as any);
  }
}
