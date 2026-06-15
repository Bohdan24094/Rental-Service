import React from "react";

export default function useMountEffect(
  effect: () => void | (() => void),
  deps: any[],
) {
  const isMount = React.useRef(false);
  React.useEffect(() => {
    if (isMount.current) return effect();
    else {
      isMount.current = true;
      return;
    }
  }, deps);
}
