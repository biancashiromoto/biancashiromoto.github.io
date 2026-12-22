import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { setMediaQuery } from "../../test/setup";
import { Tooltip } from "./Tooltip";
import { useTooltip } from "./useTooltip";

function Example() {
  const tooltip = useTooltip();
  return (
    <>
      <button type="button" aria-label="Exemplo" {...tooltip.triggerProps}>
        X<Tooltip visible={tooltip.visible}>Dica</Tooltip>
      </button>
      <button type="button">Outro</button>
    </>
  );
}

const tooltip = () => screen.getByTestId("tooltip");
const trigger = () => screen.getByRole("button", { name: "Exemplo" });

/** Simula o navegador dizendo se o foco atual é visível (jsdom trata como :focus). */
function mockFocusVisible(value: boolean) {
  const original = Element.prototype.matches;
  vi.spyOn(Element.prototype, "matches").mockImplementation(function (
    this: Element,
    selector: string,
  ) {
    return selector === ":focus-visible"
      ? value
      : original.call(this, selector);
  });
}

describe("Tooltip", () => {
  it("é ignorado pelo leitor de tela e não usa title", () => {
    render(<Example />);
    expect(tooltip().getAttribute("aria-hidden")).toBe("true");
    expect(trigger().hasAttribute("title")).toBe(false);
  });

  it("aparece com o ponteiro onde há hover e some quando ele sai", async () => {
    setMediaQuery("(hover: hover)", true);
    const user = userEvent.setup();
    render(<Example />);
    expect(tooltip().getAttribute("data-visible")).toBe("false");

    await user.hover(trigger());
    expect(tooltip().getAttribute("data-visible")).toBe("true");

    await user.unhover(trigger());
    expect(tooltip().getAttribute("data-visible")).toBe("false");
  });

  it("não aparece com o ponteiro em telas sem hover", async () => {
    setMediaQuery("(hover: hover)", false);
    const user = userEvent.setup();
    render(<Example />);
    await user.hover(trigger());
    expect(tooltip().getAttribute("data-visible")).toBe("false");
  });

  it("continua visível com o ponteiro sobre o próprio tooltip", async () => {
    setMediaQuery("(hover: hover)", true);
    const user = userEvent.setup();
    render(<Example />);
    await user.hover(trigger());
    await user.hover(tooltip());
    expect(tooltip().getAttribute("data-visible")).toBe("true");
  });

  it("aparece com o foco do teclado e some quando o foco sai", async () => {
    mockFocusVisible(true);
    const user = userEvent.setup();
    render(<Example />);
    await user.tab();
    expect(document.activeElement).toBe(trigger());
    expect(tooltip().getAttribute("data-visible")).toBe("true");

    await user.tab();
    expect(tooltip().getAttribute("data-visible")).toBe("false");
  });

  it("não aparece quando o foco vem de clique ou toque", async () => {
    mockFocusVisible(false);
    const user = userEvent.setup();
    render(<Example />);
    await user.click(trigger());
    expect(document.activeElement).toBe(trigger());
    expect(tooltip().getAttribute("data-visible")).toBe("false");
  });

  it("Esc esconde sem mover o foco e volta a aparecer no próximo foco", async () => {
    mockFocusVisible(true);
    const user = userEvent.setup();
    render(<Example />);
    await user.tab();
    await user.keyboard("{Escape}");
    expect(tooltip().getAttribute("data-visible")).toBe("false");
    expect(document.activeElement).toBe(trigger());

    await user.tab({ shift: true });
    await user.tab();
    expect(document.activeElement).toBe(trigger());
    expect(tooltip().getAttribute("data-visible")).toBe("true");
  });

  it("Esc esconde o tooltip aberto pelo ponteiro, que volta no próximo hover", async () => {
    setMediaQuery("(hover: hover)", true);
    const user = userEvent.setup();
    render(<Example />);
    await user.hover(trigger());
    await user.keyboard("{Escape}");
    expect(tooltip().getAttribute("data-visible")).toBe("false");

    await user.unhover(trigger());
    await user.hover(trigger());
    expect(tooltip().getAttribute("data-visible")).toBe("true");
  });

  it("desloca para dentro da tela quando passaria da borda direita", async () => {
    setMediaQuery("(hover: hover)", true);
    const user = userEvent.setup();
    render(<Example />);
    vi.spyOn(tooltip(), "getBoundingClientRect").mockReturnValue({
      left: 980,
      right: 1050,
    } as DOMRect);

    await user.hover(trigger());
    // 1024 (largura do jsdom) - 8 de margem - 1050 = -34
    expect(tooltip().style.getPropertyValue("--shift-x")).toBe("-34px");
  });

  it("desloca para dentro da tela quando passaria da borda esquerda", async () => {
    setMediaQuery("(hover: hover)", true);
    const user = userEvent.setup();
    render(<Example />);
    vi.spyOn(tooltip(), "getBoundingClientRect").mockReturnValue({
      left: -20,
      right: 50,
    } as DOMRect);

    await user.hover(trigger());
    expect(tooltip().style.getPropertyValue("--shift-x")).toBe("28px");
  });

  it("não desloca quando cabe na tela", async () => {
    setMediaQuery("(hover: hover)", true);
    const user = userEvent.setup();
    render(<Example />);
    vi.spyOn(tooltip(), "getBoundingClientRect").mockReturnValue({
      left: 100,
      right: 200,
    } as DOMRect);

    await user.hover(trigger());
    expect(tooltip().style.getPropertyValue("--shift-x")).toBe("0px");
  });
});
