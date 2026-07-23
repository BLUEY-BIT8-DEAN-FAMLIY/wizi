// Tiny class-name merger. clsx without conditional API surface bloat.
export function cn(...inputs: Array<string | number | false | null | undefined>) {
  return inputs.filter(Boolean).join(' ');
}
