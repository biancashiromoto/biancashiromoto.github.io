import { useLayoutEffect, useRef, type ReactNode } from "react";
import { fitToViewport } from "./fitToViewport";
import styles from "./Tooltip.module.scss";

interface TooltipProps {
  visible: boolean;
  children: ReactNode;
}

/**
 * Dica visual de um link ou botão. Fica dentro do elemento e é ignorada pelo leitor
 * de tela, porque o nome acessível já está no `aria-label` do elemento.
 * Ao aparecer, desloca-se para caber inteira na tela.
 */
export function Tooltip({ visible, children }: TooltipProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (visible && ref.current) fitToViewport(ref.current);
  }, [visible]);

  return (
    <span
      ref={ref}
      className={styles.tooltip}
      data-visible={visible}
      data-testid="tooltip"
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
