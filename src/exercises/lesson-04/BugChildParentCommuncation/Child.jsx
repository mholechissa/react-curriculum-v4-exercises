export default function Child({ onIncrement }) {
  return <button onClick={onIncrement}>Increment Counter</button>;
}

// Explanation:
// The state is managed in the Parent component.
// A function (incrementCounter) is passed down to the Child as a prop.
// When the button in Child is clicked, it calls the function from Parent,
// which updates the state and triggers a re-render.
