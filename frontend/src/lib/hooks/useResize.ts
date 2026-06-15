import { useEffect, useState } from "react";

export default function useResize() {
  const [isFullScreen, setIsFullScreen] = useState(true);
  const [onResolution, setOnResolution] = useState(true);
  const [size, setSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });

  useEffect(() => {
    const handleResize = () => {
      if (
        window.innerHeight > window.innerWidth ||
        window.innerHeight <= 766 ||
        window.innerWidth <= 1000
      )
        setOnResolution(false);
      else setOnResolution(true);

      if (
        !window.screenTop &&
        !window.screenY &&
        !window.screenLeft &&
        !window.screenX
      )
        setIsFullScreen(true);
      else setIsFullScreen(false);

      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return { ...size, onResolution, isFullScreen };
}
