/** Convierte **texto** en <strong>. */
export function rich(text: string) {
  return text.split('**').map((part, index) =>
    index % 2 ? <strong key={index}>{part}</strong> : part
  );
}
