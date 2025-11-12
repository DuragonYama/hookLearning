 import { useEffect } from "react";

 export function useInterval(f : () => void, isRunning: boolean) {
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(f, 1000);
    return () => clearInterval(interval);
  }, [f, isRunning]);
 } 
