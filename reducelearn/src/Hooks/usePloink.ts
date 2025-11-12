 import { useState, useEffect } from "react";

export function usePloink(count: number) {
  const [color, setColor] = useState("black");
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (count % 2 === 0)
    {
      setColor("blue");
    }
    else
    {
      setColor("red");
    }

    setScale(1.5);

    const timeout = setTimeout(() => setScale(1), 200);
    return () => clearTimeout(timeout);
  }, [count]);

  return [scale, color] as const;
}