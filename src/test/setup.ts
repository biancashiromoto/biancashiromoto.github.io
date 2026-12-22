import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

// matchMedia controlável pelos testes (jsdom não implementa).
const mediaState = new Map<string, boolean>();

export function setMediaQuery(query: string, matches: boolean): void {
  mediaState.set(query, matches);
}

function installMatchMedia(): void {
  window.matchMedia = vi.fn((query: string) => ({
    matches: mediaState.get(query) ?? false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(() => false),
  })) as unknown as typeof window.matchMedia;
}

// IntersectionObserver controlável pelos testes.
type Callback = IntersectionObserverCallback;

export class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = [];
  readonly targets = new Set<Element>();

  constructor(
    readonly callback: Callback,
    readonly options?: IntersectionObserverInit,
  ) {
    MockIntersectionObserver.instances.push(this);
  }

  observe(target: Element): void {
    this.targets.add(target);
  }

  unobserve(target: Element): void {
    this.targets.delete(target);
  }

  disconnect(): void {
    this.targets.clear();
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }

  trigger(entry: Partial<IntersectionObserverEntry>): void {
    const target = entry.target ?? [...this.targets][0];
    this.callback(
      [
        {
          isIntersecting: false,
          ...entry,
          target,
        } as IntersectionObserverEntry,
      ],
      this as unknown as IntersectionObserver,
    );
  }
}

beforeEach(() => {
  mediaState.clear();
  installMatchMedia();
  MockIntersectionObserver.instances = [];
  window.IntersectionObserver =
    MockIntersectionObserver as unknown as typeof IntersectionObserver;
  Element.prototype.scrollIntoView = vi.fn();
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  vi.restoreAllMocks();
});
