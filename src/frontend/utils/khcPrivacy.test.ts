import { readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

// KHC Presenter must not send usage tracking to third parties (removed FreeShow's Google Analytics).
const TRACKERS = ["google-analytics.com", "googletagmanager.com", "measurement_id"]

function sourceFiles(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
        const path = join(dir, name)
        if (statSync(path).isDirectory()) return sourceFiles(path)
        return /\.(ts|js|svelte|html)$/.test(name) && !name.endsWith(".test.ts") ? [path] : []
    })
}

describe("KHC privacy", () => {
    it("contains no analytics or tracking endpoints", () => {
        const offenders = [...sourceFiles("src"), "public/index.html", "public/loading.html"].filter((file) => {
            const text = readFileSync(file, "utf8").toLowerCase()
            return TRACKERS.some((t) => text.includes(t))
        })
        expect(offenders).toEqual([])
    })
})
