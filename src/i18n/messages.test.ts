import { describe, expect, it } from "vitest";
import { messages } from "./messages";

function flatten(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(flatten);
  return Object.values(value as Record<string, unknown>).flatMap(flatten);
}

describe("messages", () => {
  it("tem as mesmas chaves em português e inglês", () => {
    expect(Object.keys(messages.en).sort()).toEqual(
      Object.keys(messages.pt).sort(),
    );
  });

  it("não tem textos vazios", () => {
    for (const text of [...flatten(messages.pt), ...flatten(messages.en)]) {
      expect(text.trim()).not.toBe("");
    }
  });

  it("traduz de fato os textos que mudam com o idioma", () => {
    expect(messages.pt.role).not.toBe(messages.en.role);
    expect(messages.pt.bio[0]).not.toBe(messages.en.bio[0]);
  });
});
