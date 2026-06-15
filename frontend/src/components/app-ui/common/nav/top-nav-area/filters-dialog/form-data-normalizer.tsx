export type FormData = {
  RentalType: Array<number>;
  PropertyType: Array<number>;
  Furnished: boolean;
  NumberOfRoomsMin: number;
  NumberOfRoomsMax: number;
  PriceMin: number;
  PriceMax: number;
  Location: string;
  Latitude: number;
  Longitude: number;
  Guarantor: boolean;
  AgentsInvolved: number;
  FloorMin: number;
  FloorMax: number;
  CheckInDate: Date | null;
  CheckOutDate: Date | null;
  Shelter: Array<number>;
  Amenities: Array<number>;
  Rules: Array<number>;
  UtilitiesCovered: Array<number>;
};

function normalizeArray(value: unknown): number[] {
  if (Array.isArray(value)) return value.map(Number);
  if (value === undefined || value === null || value === "") return [];
  return [Number(value)];
}

function normalizeBoolean(value: unknown): boolean {
  return value === true || value === "true" || value === 1 || value === "1";
}

function normalizeNumber(value: unknown, defaultValue?: number): number {
  if (value === undefined || value === null || value === "")
    return defaultValue || 0;
  return Number(value);
}

function normalizeDate(value: unknown): Date | null {
  if (!value) return null;
  const d = new Date(value as string);
  return isNaN(d.getTime()) ? null : d;
}

export function FormDataNormalizer(raw: any): FormData {
  return {
    RentalType: normalizeArray(raw.RentalType),
    PropertyType: normalizeArray(raw.PropertyType),
    Furnished: normalizeBoolean(raw.Furnished),
    NumberOfRoomsMin: normalizeNumber(raw.NumberOfRoomsMin),
    NumberOfRoomsMax: normalizeNumber(raw.NumberOfRoomsMax),
    PriceMin: normalizeNumber(raw.PriceMin, 0),
    PriceMax: normalizeNumber(raw.PriceMax, 20_000),
    Location: String(raw.Location ?? ""),
    Latitude: normalizeNumber(raw.Latitude),
    Longitude: normalizeNumber(raw.Longitude),
    Guarantor: normalizeBoolean(raw.Guarantor),
    AgentsInvolved: normalizeNumber(raw.AgentsInvolved),
    FloorMin: normalizeNumber(raw.FloorMin),
    FloorMax: normalizeNumber(raw.FloorMax),
    CheckInDate: normalizeDate(raw.CheckInDate),
    CheckOutDate: normalizeDate(raw.CheckOutDate),
    Shelter: normalizeArray(raw.Shelter),
    Amenities: normalizeArray(raw.Amenities),
    Rules: normalizeArray(raw.Rules),
    UtilitiesCovered: normalizeArray(raw.UtilitiesCovered),
  };
}
