"use client";
import { cn } from "@/lib/utils";
import logo from "@/images/logo.png";
import Image from "next/image";
import LeftNavArea from "./left-nav-area/left-nav-area";
import TopNavArea from "./top-nav-area/top-nav-area";
import useResize from "@/lib/hooks/useResize";
import Link from "next/link";

export default function NavBar({ children }: { children: React.ReactNode }) {
  const { width, height, onResolution } = useResize();

  return (
    <main className={cn("w-full", !onResolution && "hidden")}>
      <div className="absolute top-0 z-20 h-14 w-full bg-gradient-to-b from-white from-[60%] to-transparent" />
      <LeftNavArea pageSize={{ width, height }} />

      <Link
        href={"/main"}
        className="absolute left-5 top-5 z-50 flex items-center justify-center"
      >
        <Image
          alt="logo"
          src={logo}
          width={55}
          height={55}
          className="object-cover drop-shadow-[0_0_3px_#00000080]"
        />
      </Link>

      <section className="inset-x absolute left-0 top-0 flex h-full w-full overflow-hidden rounded-tl-4xl *:pb-10 *:pl-nav-offset-left *:pr-2 *:pt-[121px]">
        {children}
      </section>

      <TopNavArea pageSize={{ width, height }} />
      <div className="absolute left-0 top-0 z-20 h-full w-14 bg-gradient-to-r from-white from-[60%] to-transparent" />
    </main>
  );
}
