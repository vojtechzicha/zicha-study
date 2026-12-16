import { describe, expect, it } from "vitest"
import { formatPoints, parsePoints } from "./status-utils"

describe("formatPoints", () => {
  it("uses the right Czech form", () => {
    expect(formatPoints(1)).toBe("1\u00a0bod")
    expect(formatPoints(3)).toBe("3\u00a0body")
    expect(formatPoints(85)).toBe("85\u00a0bodů")
  })

  it("shows decimals with a comma and the genitive singular", () => {
    expect(formatPoints(24.5)).toBe("24,5\u00a0bodu")
    expect(formatPoints(2.25)).toBe("2,25\u00a0bodu")
  })
})

describe("parsePoints", () => {
  it("keeps decimals written with a point or a comma", () => {
    expect(parsePoints("24.5")).toBe(24.5)
    expect(parsePoints("24,5")).toBe(24.5)
    expect(parsePoints("85")).toBe(85)
  })

  it("returns null for an empty or invalid value", () => {
    expect(parsePoints("")).toBeNull()
    expect(parsePoints("abc")).toBeNull()
  })
})
