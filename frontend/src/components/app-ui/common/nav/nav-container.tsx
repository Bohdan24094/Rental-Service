"use client";
import dynamic from "next/dynamic";
const NavBar = dynamic(
  () => {
    return import("@/components/app-ui/common/nav/nav-bar");
  },
  { ssr: false },
);

export default function NavContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return <NavBar>{children}</NavBar>;
}
