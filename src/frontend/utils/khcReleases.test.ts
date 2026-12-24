import { describe, expect, it } from "vitest"
import { isNewerVersion, KHC_RELEASES_API, KHC_RELEASES_URL } from "./khcReleases"

describe("isNewerVersion", () => {
    it.each([
        ["2.0.1", "2.0.0"],
        ["2.1.0", "2.0.9"],
        ["2.0.10", "2.0.9"],
        ["3.0.0", "2.9.9"],
        ["2.0.0", "1.6.8"],
        ["2.0.0", "2.0.0-beta.1"],
        ["2.0.0-beta.10", "2.0.0-beta.2"]
    ])("offers %s to a computer running %s", (candidate, current) => {
        expect(isNewerVersion(candidate, current)).toBe(true)
    })

    it.each([
        ["2.0.0", "2.0.0"],
        ["2.0.0", "2.0.1"],
        ["1.6.9", "2.0.0"],
        ["2.0.0-beta.1", "2.0.0"],
        ["", "2.0.0"],
        ["not-a-version", "2.0.0"],
        ["2.0.1", ""]
    ])("does not offer '%s' to a computer running '%s'", (candidate, current) => {
        expect(isNewerVersion(candidate, current)).toBe(false)
    })
})

describe("release addresses", () => {
    it("only point at the KHC repository", () => {
        expect(KHC_RELEASES_URL).toBe("https://github.com/infokingshousechurch-commits/KHC-Presenter/releases")
        expect(KHC_RELEASES_API).toBe("https://api.github.com/repos/infokingshousechurch-commits/KHC-Presenter/releases")
    })
})
