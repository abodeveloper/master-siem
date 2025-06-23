export {};

declare global {
  interface Window {
    insertToChat?: (text: string) => void;
  }
}
