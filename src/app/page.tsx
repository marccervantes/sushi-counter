"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Options } from "canvas-confetti";

export default function Home() {
  const [count, setCount] = useState(0);
  const [celebrated, setCelebrated] = useState<number[]>([]);
  const confettiRef = useRef<((opts?: Options) => void) | null>(null);

  // Cargar confetti solo en cliente
  useEffect(() => {
    if (typeof window === "undefined") return;
    import("canvas-confetti").then((mod) => {
      confettiRef.current = mod.default;
    });
  }, []);

  // Cargar valores guardados
  useEffect(() => {
    const savedCount = localStorage.getItem("sushiEaten");
    const savedCelebrated = localStorage.getItem("sushiCelebrated");

    if (savedCount !== null) setCount(parseInt(savedCount, 10));
    if (savedCelebrated) {
      try {
        setCelebrated(JSON.parse(savedCelebrated));
      } catch {
        setCelebrated([]);
      }
    }
  }, []);

  // Guardar en localStorage
  useEffect(() => {
    localStorage.setItem("sushiEaten", count.toString());
  }, [count]);

  useEffect(() => {
    localStorage.setItem("sushiCelebrated", JSON.stringify(celebrated));
  }, [celebrated]);

  // Función de confeti múltiple
  const fireConfettiSequence = (confetti: (opts?: Options) => void) => {
    const totalCount = 200;
    const defaults: Partial<Options> = {
      origin: { y: 0.7 },
    };

    function fire(particleRatio: number, opts: Partial<Options>) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(totalCount * particleRatio),
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  // Salta el confeti
  useEffect(() => {
    if (!confettiRef.current || count <= 0) return;

    const isMultipleOf10 = count % 10 === 0;
    const alreadyCelebrated = celebrated.includes(count);

    if (isMultipleOf10 && !alreadyCelebrated) {
      setCelebrated((prev) => [...prev, count]);
      fireConfettiSequence(confettiRef.current);
    }
  }, [count, celebrated]);

  const decrement = () => setCount((prev) => Math.max(prev - 1, 0));
  const increment = () => setCount((prev) => prev + 1);
  const reset = () => {
    setCount(0);
    setCelebrated([]);
    localStorage.removeItem("sushiCelebrated");
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="text-center space-y-8 max-w-md w-full">
        <div className="select-none">
          <h1 className="text-6xl font-bold text-white">Sushi counter</h1>
          <Image
            className="m-auto"
            src="/images/sushi.webp"
            alt="Sushi"
            width={300}
            height={300}
          />
          <p className="text-9xl text-white">{count}</p>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            className="bg-white px-8 py-3 rounded-xl font-semibold hover:scale-105 active:scale-95 flex items-center gap-2"
            onClick={decrement}
          >
            <Image src="/images/minus.svg" alt="-" width={20} height={20} />
          </button>

          <button
            className="bg-white px-8 py-3 rounded-xl font-semibold hover:scale-105 active:scale-95 flex items-center gap-2"
            onClick={increment}
          >
            <Image src="/images/plus.svg" alt="+" width={15} height={20} />
          </button>
        </div>

        <div className="flex justify-center">
          <button
            onClick={reset}
            className="bg-white px-8 py-3 rounded-xl font-semibold hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            Reset
          </button>
        </div>
      </div>

      {/* <footer className="fixed bottom-0 mt-12 py-6 text-center text-sm text-white">
        - Designed <span className="font-sans">&</span> coded by{" "}
        <span>
          <a href="https://www.linkedin.com/in/marc-cervantes-garcia/">
            Marc Cervantes Garcia
          </a>
        </span>
      </footer> */}
    </div>
  );
}
