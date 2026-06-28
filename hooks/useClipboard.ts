import { useState } from "react";

export function useClipboard() {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = async (
    text: string,
    identifier: string
  ) => {
    try {
      await navigator.clipboard.writeText(text);

      setCopiedText(identifier);

      setTimeout(() => {
        setCopiedText(null);
      }, 2000);
    } catch {
      console.error("Copy failed");
    }
  };

  return {
    copiedText,
    handleCopy,
  };
}