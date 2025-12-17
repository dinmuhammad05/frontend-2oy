"use client";

import { useCountStore } from "@/store/useCounter";



export default function Home() {
  const { count, decrement, increment, setNumber } = useCountStore(
    (state) => state
  );
  return (
    <div>
      <h1 className="text-4xl">{count}</h1>
      <button onClick={() => decrement()}>-</button>
      <button onClick={() => increment()}>+</button>
      <button onClick={() => setNumber(1000)}>1000</button>
    </div>
  );
}
