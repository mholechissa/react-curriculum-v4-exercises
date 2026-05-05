import { useState } from 'react';
import Child from './Child';

export default function Parent() {
  const [count, setCount] = useState(0);

  function incrementCounter() {
    setCount((prev) => prev + 1);
  }

  return (
    <div>
      <h2>Parent Counter: {count}</h2>
      <Child onIncrement={incrementCounter} />
    </div>
  );
}

// Explanation:
// The state is managed in the Parent component.
// A function (incrementCounter) is passed down to the Child as a prop.
// When the button in Child is clicked, it calls the function from Parent,
// which updates the state and triggers a re-render.
