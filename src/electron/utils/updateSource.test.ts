import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

// KHC Presenter is a FreeShow fork. These checks stop a later merge from FreeShow
// from silently pointing KHC computers back at FreeShow's updates.
const root = join(__dirname, "../../..")
const read = (path: string) => readFileSync(join(root, path), "utf8")

function sourceFiles(folder: string): string[] {
    return readdirSync(join(root, folder), { withFileTypes: true }).flatMap((entry) => {
        const path = `${folder}/${entry.name}`
        if (entry.isDirectory()) return sourceFiles(path)
        return /\.(ts|svelte)$/.test(entry.name) && !entry.name.endsWith(".test.ts") ? [path] : []
    })
}

describe("KHC Presenter update source", () => {
    const pkg = JSON.parse(read("package.json"))
    const lock = JSON.parse(read("package-lock.json"))

    it("names the KHC repository in package.json", () => {
        expect(pkg.repository).toContain("infokingshousechurch-commits/KHC-Presenter")
    })

    it("sets the build's update source to KHC draft releases", () => {
        const config = read("config/building/electron-builder.yaml").replaceAll("\r\n", "\n")
        expect(config).toContain("publish:\n    provider: github\n    owner: infokingshousechurch-commits\n    repo: KHC-Presenter\n    releaseType: draft\n")
    })

    it("uses the same version in package.json and the lock file", () => {
        expect(lock.version).toBe(pkg.version)
        expect(lock.packages[""].version).toBe(pkg.version)
    })

    it("keeps the internal name, which decides where songs and settings are stored", () => {
        expect(pkg.name).toBe("freeshow")
    })

    it("never publishes from an npm script", () => {
        expect(Object.values(pkg.scripts).filter((script: any) => /--publish (?!never)/.test(script))).toEqual([])
    })

    it("has no workflow that publishes FreeShow packages", () => {
        expect(existsSync(join(root, ".github/workflows/winget.yml"))).toBe(false)
        expect(existsSync(join(root, ".github/workflows/release.yml"))).toBe(false)
    })

    it("has no code that installs updates by itself or links to FreeShow downloads", () => {
        const offenders = sourceFiles("src").filter((path) => /electron-updater|AUTO_UPDATE|autoUpdates|freeshow\.app\/\?download|ChurchApps\/FreeShow\/releases/i.test(read(path)))
        expect(offenders).toEqual([])
    })
})
