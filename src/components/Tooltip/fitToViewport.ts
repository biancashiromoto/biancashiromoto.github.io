/** Margem mínima entre o elemento flutuante e a borda da tela. */
export const VIEWPORT_MARGIN_PX = 8;

/**
 * Mede o elemento e grava em `--shift-x` o deslocamento horizontal que o mantém
 * inteiro na tela, com 8px de margem. Usado pelo tooltip e pelo menu do CV.
 */
export function fitToViewport(element: HTMLElement): void {
  element.style.setProperty("--shift-x", "0px");
  const rect = element.getBoundingClientRect();
  const viewport = document.documentElement.clientWidth || window.innerWidth;
  let shift = 0;
  if (rect.left < VIEWPORT_MARGIN_PX) {
    shift = VIEWPORT_MARGIN_PX - rect.left;
  } else if (rect.right > viewport - VIEWPORT_MARGIN_PX) {
    shift = viewport - VIEWPORT_MARGIN_PX - rect.right;
  }
  element.style.setProperty("--shift-x", `${shift}px`);
}
