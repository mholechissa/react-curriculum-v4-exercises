//src/exercises/lesson-03/BugEffectLoop.jsx

/* 
  BUG #1 — Effect Issue 

  This component uses useState and useEffect to update a value.
  The effect is running on every render, which causes the
  component to behave incorrectly.
  */

import { useEffect, useState } from 'react';

export default function BugEffectLoop() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount((prev) => prev + 1);
  }, []);

  return <p>Bug 1 Count: {count}</p>;
}

// Explanation:
// (Write your explanation here)

// Explanation:
// The useEffect was running on every render because no dependency array was provided.
// Each time it ran, it updated the state using setCount, which caused another render,
// creating an infinite loop. Adding an empty dependency array ensures the effect runs
// only once when the component mounts, preventing the loop.
