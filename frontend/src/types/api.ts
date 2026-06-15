import { UUID } from "crypto";

export type RegistrReturnProps = {
  jwt: string;
};

export type ListingProps = {
  rentalType: "rental" | "sublet";
  propertyType: "apartment" | "house" | "cottage" | "duplex" | "condo";
  contactMethod: "calls" | "messages" | "calls-and-messages";
  furnished: boolean;
  areaM2: number;
  numberOfRooms: number;
  location: string;
  price: number;
  utilitiesCovered: Array<string>;
  guarantor: boolean;
  latitude: number;
  longitude: number;
  phoneNumber: string;
  agentsInvolved: "agent-fee-applies" | "no-agent-fee"; // need to change on backend
  onlineTour: "will-do" | "don’t-want-to"; // need to change on backend
  floor: number;
  totalFloors: number;
  deposit: number;
  checkInDate: string;
  checkOutDate: string;
  shelter: "in-apartment" | "on-floor" | "in-build" | null;
  roomsDescription: string;
  roomDetails: Record<string, number>;
  furnitureDetails: Record<string, boolean>;
  furnitureDescription: string;
  amenities: Array<string>;
  rules: Array<string>;
  description: string;
};

export type ListingReturnProps = {
  status: 0 | 1 | 2;
  photosUrls: URL[];
  listingId: UUID;
} & ListingProps;

export type UserReturnProps = {
  id: UUID;
  avatarUrl: null;
  firstName: string | null;
  lastName: string | null;
  profession: string | null;
  location: string | null;
  username: string | null;
  phoneNumber: string | null;
  emailAddress: string | null;
  dateOfBirth: string | null;
  gender: string | null;
  interfaceLanguage: null; // need to check
  description: string | null;
};
