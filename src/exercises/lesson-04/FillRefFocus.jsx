import { useRef } from 'react';

export default function FillRefFocus() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <div>
      <h2>useRef: Focusing an Input</h2>

      <input ref={inputRef} type="text" placeholder="Type here..." />

      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}
// Explanation:
// useRef is used to directly access a DOM element.
// We attach the ref to the input element and then call .focus()
// on that element when the button is clicked.
// This allows us to imperatively control the DOM.
