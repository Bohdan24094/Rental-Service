import { Virtualizer } from "@tanstack/react-virtual";
import { useEffect, useState } from "react";

export default function useScrollProgress(
  virtualizer: Virtualizer<any, Element>,
  key: string,
) {
  useEffect(() => {
    const savedOffset = sessionStorage.getItem(key);

    if (savedOffset) {
      const { offset, prevHeight } = JSON.parse(savedOffset);
      const scroll = (virtualizer.getTotalSize() * offset) / prevHeight;

      virtualizer.scrollToOffset(scroll, {
        behavior: "auto",
      });
    }

    return () => {
      const offset = virtualizer.scrollOffset || 1;
      sessionStorage.setItem(
        key,
        JSON.stringify({
          offset: offset,
          prevHeight: virtualizer.getTotalSize(),
        }),
      );
    };
  }, [virtualizer]);
}
