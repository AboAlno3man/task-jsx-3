export function Button({ type, action, Text }) {
  return (
    <button type={type} onClick={action}>
      {Text}
    </button>
  );
}
