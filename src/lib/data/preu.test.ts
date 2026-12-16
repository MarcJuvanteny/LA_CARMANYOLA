import { describe, expect, it } from "vitest";
import { llegeixPreu } from "./carta";

describe("llegeixPreu", () => {
  it("accepta coma o punt i ho passa a cèntims", () => {
    expect(llegeixPreu("12,50")).toEqual({ centims: 1250 });
    expect(llegeixPreu("12.5")).toEqual({ centims: 1250 });
    expect(llegeixPreu(" 9 ")).toEqual({ centims: 900 });
    expect(llegeixPreu("0")).toEqual({ centims: 0 });
    expect(llegeixPreu("1000")).toEqual({ centims: 100_000 });
  });

  it("buit no és 0 €: és un error", () => {
    expect(llegeixPreu("")).toEqual({ error: "buit" });
    expect(llegeixPreu("   ")).toEqual({ error: "buit" });
  });

  it("text, negatius i formats estranys no es desen", () => {
    expect(llegeixPreu("12,5a")).toEqual({ error: "format" });
    expect(llegeixPreu("-3")).toEqual({ error: "format" });
    expect(llegeixPreu("1e3")).toEqual({ error: "format" });
    expect(llegeixPreu("12,50 €")).toEqual({ error: "format" });
  });

  it("més de 1.000 € no passa (el servidor també el rebutjaria)", () => {
    expect(llegeixPreu("1000,01")).toEqual({ error: "maxim" });
  });
});
