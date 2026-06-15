import { VirtualItem, Virtualizer } from "@tanstack/react-virtual";
import { RefObject } from "react";

export default function DynamicResizeRows(
  virtualizer: Virtualizer<any, Element>,
  container: RefObject<HTMLElement>,
  virtualItem: VirtualItem[],
) {
  virtualItem.forEach((item) => {
    const card_row = container.current?.querySelector(
      `[data-index="${item.index}"]`,
    );

    if (card_row) {
      const itemHeight = card_row.children[0]?.clientHeight || 0;
      const finalHeight = itemHeight + 24;

      if (item.size !== finalHeight)
        virtualizer.resizeItem(item.index, finalHeight);
    }
  });
}
