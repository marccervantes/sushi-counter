"use client";

import { useEffect, useState } from "react";
import Image from 'next/image'

export default function Home() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const savedCount = localStorage.getItem("sushiEaten");

    if (savedCount !== null) {
      setCount(parseInt(savedCount, 10));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("sushiEaten", count.toString());
  }, [count]);

  const decrement = () => setCount(prev => Math.max(prev - 1, 0));

  const increment = () => setCount(prev => prev + 1);

  const reset = () => setCount(0);
  
  return (
    <div className="flex flex-col items-center justify-center px-4 py-8 min-h-screen -mt-12">
      <div className="text-center space-y-8 max-w-md w-full">
        <div className="counter-display text-foreground select-none">
          <h1 className="text-6xl font-bold text-white">Sushi counter</h1>
          <Image
            className="m-auto"
            src="/images/sushi.webp"
            alt="Picture of the author"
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
            <Image
              src="/images/minus.svg"
              alt="Picture of the author"
              width={20}
              height={20}
            />
          </button>
          
          <button
            className="bg-white px-8 py-3 rounded-xl font-semibold hover:scale-105 active:scale-95 flex items-center gap-2"
            onClick={increment}
          >
            <Image
              src="/images/plus.svg"
              alt="Picture of the author"
              width={15}
              height={20}
            />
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
      <footer className="fixed bottom-0 mt-12 py-6 text-center text-sm text-white">
        © {new Date().getFullYear()} - Designed <span className='font-sans'>&</span> coded by <span><a href='https://www.linkedin.com/in/marc-cervantes-garcia/'>Marc Cervantes Garcia</a></span>
      </footer>
    </div>
  );
}
