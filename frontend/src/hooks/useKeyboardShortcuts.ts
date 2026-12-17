import { useEffect } from 'react';

export interface ShortcutBinding {
  key: string;
  ctrlOrMeta?: boolean;
  handler: (event: KeyboardEvent) => void;
}

/**
 * Registers keyboard shortcuts for fast POS & dashboard navigation
 * (e.g., Ctrl+K command palette, F2 search, F4 hold cart, F8 checkout).
 */
export function useKeyboardShortcuts(bindings: ShortcutBinding[]) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      for (const binding of bindings) {
        const keyMatches = event.key.toLowerCase() === binding.key.toLowerCase();
        const modifierMatches = binding.ctrlOrMeta
          ? event.ctrlKey || event.metaKey
          : !event.ctrlKey && !event.metaKey;

        if (keyMatches && modifierMatches) {
          event.preventDefault();
          binding.handler(event);
          break;
        }
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bindings]);
}
