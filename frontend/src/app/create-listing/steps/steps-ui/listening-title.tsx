import { ReactNode } from "react";

export default function ListingFormTitle({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <span className="mb-[2px] text-nowrap font-[600] leading-6 text-secondary md:text-sm lg:text-base">
      {children}
    </span>
  );
}
