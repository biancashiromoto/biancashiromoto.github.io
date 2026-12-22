import { useEffect, useState, type RefObject } from "react";

/**
 * Indica se o marcador (a primeira tela inteira) já passou todo por baixo da faixa do
 * topo. Usa IntersectionObserver em vez de ouvir a rolagem (research.md R12).
 * O marcador precisa cobrir a primeira tela: como ele começa visível, qualquer rolagem,
 * mesmo um salto direto até o fim, muda o estado e dispara o observador.
 */
export function usePinnedAfter(
  marker: RefObject<Element | null>,
  barHeightPx: number,
): boolean {
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const element = marker.current;
    if (!element) return;
    // 1px de folga: a borda inferior do marcador pode parar exatamente na linha da faixa.
    const line = barHeightPx + 1;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setPinned(!entry.isIntersecting && entry.boundingClientRect.top < line);
      },
      { rootMargin: `-${line}px 0px 0px 0px` },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [marker, barHeightPx]);

  return pinned;
}
