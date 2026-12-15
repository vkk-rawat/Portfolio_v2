import { useEffect, useState } from "react";
import { addListener, launch, stop } from "devtools-detector";

export const useDevToolsOpen = () => {
  const [isDevToolsOpen, setIsDevToolsOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // The detector probes every 500ms by console.table/log-ing a large array and
    // then calling console.clear(). In dev that wipes the console and floods the
    // browser logs Next forwards to .next/dev/logs, so only run it in production.
    if (process.env.NODE_ENV !== "production") return;
    addListener((isOpen) => {
      if (isOpen) {
        setIsDevToolsOpen(true);
        stop();
      }
    });
    launch();
    return () => {
      stop();
    };
  }, []);
  return { isDevToolsOpen };
};
