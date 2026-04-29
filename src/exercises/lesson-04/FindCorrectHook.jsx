// TOPIC: Choose the correct tool: useRef vs useState
// TASK: Make sure it updates the text *without* triggering a re-render
export default function FindCorrectHook() {
  let clickCount = 0; // ← incorrect implementation

  function handleClick() {
    clickCount++;
  }

  return (
    <div>
      <h2>useRef vs useState Decision</h2>
      <button onClick={handleClick}>{clickCount} Clicks</button>
    </div>
  );
}
// useRef is used to directly access a DOM element.
// We attach the ref to the input element and then call .focus()
// on that element when the button is clicked.
// This allows us to imperatively control the DOM.
