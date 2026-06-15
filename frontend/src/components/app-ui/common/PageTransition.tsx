// components/ProgressBar.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function ProgressBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const prevPath = useRef(pathname);

  useEffect(() => {
    if (pathname !== prevPath.current) {
      setVisible(true);
      prevPath.current = pathname;

      const timer = setTimeout(() => {
        setVisible(false);
      }, 700);

      return () => clearTimeout(timer);
    }
  }, [pathname]);

  return (
    <div
      className={`fixed left-0 top-0 z-50 h-[3px] bg-blue-500 transition-all duration-700 ${
        visible ? "w-full" : "w-0"
      }`}
    />
  );
}
