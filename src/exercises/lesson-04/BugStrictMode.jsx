// TOPIC: StrictMode Effects and Cleanup
// TASK: Notice how the count increments incorrectly based on the `setInterval` logic. Fix the useEffect so that the counter increments correctly.
import { useEffect, useState } from 'react';

export default function BugStrictMode() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return <p>Count: {count}</p>;
}

// Write your explanation of how StrictMode helps us catch this bug
// StrictMode helps catch bugs by running effects twice in development.
// The cleanup function clears the old timer
// so only one interval runs.
