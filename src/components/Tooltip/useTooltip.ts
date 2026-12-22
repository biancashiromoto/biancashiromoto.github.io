import { useEffect, useState, type FocusEvent, type PointerEvent } from "react";

function canHover(event: PointerEvent): boolean {
  return (
    event.pointerType !== "touch" && window.matchMedia("(hover: hover)").matches
  );
}

function isFocusVisible(element: Element): boolean {
  try {
    return element.matches(":focus-visible");
  } catch {
    // Navegador sem suporte ao seletor: mostra no foco.
    return true;
  }
}

/**
 * Estado do tooltip de um link ou botão (research.md R7).
 * Aparece com o ponteiro (só onde há hover) e com foco visível; Esc esconde até o
 * próximo ponteiro ou foco, sem mover o foco.
 */
export function useTooltip(shown = true) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const visible = shown && (hovered || focused) && !dismissed;

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDismissed(true);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [visible]);

  const triggerProps = {
    onPointerEnter: (event: PointerEvent) => {
      if (!canHover(event)) return;
      setDismissed(false);
      setHovered(true);
    },
    onPointerLeave: () => setHovered(false),
    onFocus: (event: FocusEvent) => {
      if (!isFocusVisible(event.currentTarget)) return;
      setDismissed(false);
      setFocused(true);
    },
    onBlur: () => setFocused(false),
  };

  return { visible, triggerProps };
}
