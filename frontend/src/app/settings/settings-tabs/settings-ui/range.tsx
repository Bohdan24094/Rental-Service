import { Input } from "@/components/ui/input";
import { useEffect, useRef } from "react";

export default function Range({
  variant,
}: {
  variant: "default" | "transparent" | "double-sided";
}) {
  const input = useRef<HTMLInputElement>(null);
  const thumb = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant === "default") {
      input.current &&
        input.current.addEventListener("input", (event) => {
          const tempSliderValue = (event.target as any).value;
          const progress = (tempSliderValue / (input.current as any).max) * 100;
          (input.current as any).style.background =
            `linear-gradient(to right, rgba(9, 139, 248, 1) 0%, rgba(3, 80, 167, 1) ${progress}%, rgba(236, 237, 241, 1) ${progress}%)`;
        });
    } else if (variant === "double-sided") {
      input.current &&
        input.current.addEventListener("input", (event) => {
          const tempSliderValue = (event.target as any).value;
          const progress = (tempSliderValue / (input.current as any).max) * 100;

          (thumb.current as any).style.left = `${tempSliderValue}%`;

          if (progress > 50) {
            // (thumb.current as any).style.background = "rgba(9, 139, 248, 1)";
            (input.current as any).style.background =
              `linear-gradient(to right, rgba(236, 237, 241, 1) 0%, rgba(236, 237, 241, 1) 50%, rgba(9, 139, 248, 1) 50%, rgba(3, 80, 167, 1) ${progress}%, rgba(236, 237, 241, 1) ${progress}%)`;
          } else {
            // (thumb.current as any).style.background = "rgba(3, 80, 167, 1)";
            (input.current as any).style.background =
              `linear-gradient(to right, rgba(236, 237, 241, 1) 0%, rgba(236, 237, 241, 1) ${progress}%, rgba(3, 80, 167, 1) ${progress}%, rgba(9, 139, 248, 1) 50%, rgba(236, 237, 241, 1) 50%)`;
          }
        });
    }
  }, []);

  if (variant === "double-sided")
    return (
      <span className="relative flex w-full items-center">
        <div className="pointer-events-none absolute left-1/2 z-10 size-6 -translate-x-1/2 rounded-full border-4 border-white bg-button" />
        <Input
          min={2}
          max={98}
          ref={input}
          type="range"
          className="motivation-range motivation-range-thumb-hide flex items-center justify-center"
        />
        <div
          ref={thumb}
          className="border-1 pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 rounded-full border-primary-background bg-white shadow-[0px_0_0_2px_rgb(3,_80,_167),_0px_2px_4px_0px_rgba(0,_0,_0,_1)] md:size-3 lg:size-[14px]"
        />
      </span>
    );
  else
    return (
      <Input
        max={100}
        ref={input}
        type="range"
        className="motivation-range md:!h-3"
        style={{
          background:
            variant === "default"
              ? `linear-gradient(to right, rgba(9, 139, 248, 1) 0%, rgba(3, 80, 167, 1) 50%, rgba(236, 237, 241, 1) 50%)`
              : "rgba(236, 237, 241, 1)",
        }}
      />
    );
}
