import { describe, expect, it } from "vitest";
import { MovionHeader as publicMovionHeader } from "./api";
import { MovionHeader as implementationMovionHeader } from "@/components/movion/MovionHeader";

describe("Movion public API", () => {
  it("re-exports the existing header without duplicating its implementation", () => {
    expect(publicMovionHeader).toBe(implementationMovionHeader);
  });
});