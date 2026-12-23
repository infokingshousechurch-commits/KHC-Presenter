import { readFileSync } from "node:fs"
import { beforeEach, describe, expect, it, vi } from "vitest"

const h = vi.hoisted(() => ({ stores: {} as any }))
vi.mock("../stores", async () => {
    const { writable: w } = await import("svelte/store")
    h.stores = { actions: w({}), loadedState: w([]), scenes: w({}), special: w({}), styles: w({}) }
    return h.stores
})

import { get } from "svelte/store"
import { KHC_DEFAULTS_VERSION, KHC_LOOKS, KHC_MACROS, KHC_STYLES, mergeKhcDefaults, seedKhcDefaults } from "./khcDefaults"

describe("KHC default Looks and macros", () => {
    beforeEach(() => {
        h.stores.actions.set({})
        h.stores.scenes.set({})
        h.stores.styles.set({})
        h.stores.special.set({})
        h.stores.loadedState.set(["synced_settings"])
    })

    it("adds all 8 Looks, 3 styles and 3 macros to an empty install", () => {
        const r = mergeKhcDefaults({ styles: {}, scenes: {}, actions: {} })
        expect(Object.keys(r.scenes)).toHaveLength(8)
        expect(Object.keys(r.styles)).toHaveLength(3)
        expect(Object.values(r.actions).map((a: any) => a.name)).toEqual(["START WORSHIP", "START PREACHING", "ALTAR CALL"])
        expect(r.added).toBe(14)
    })

    it("never overwrites an operator's edited Look or existing data", () => {
        const edited = { name: "Worship (edited)", content: { style: "my_style" } }
        const r = mergeKhcDefaults({ styles: { mine: { name: "Mine" } }, scenes: { khc_look_worship: edited, other: { name: "Other" } }, actions: {} })
        expect(r.scenes.khc_look_worship).toEqual(edited)
        expect(r.scenes.other).toEqual({ name: "Other" })
        expect(r.styles.mine).toEqual({ name: "Mine" })
        expect(r.added).toBe(13)
    })

    it("every Look uses a KHC style, and every macro uses real action commands and real Looks", () => {
        const actionData = readFileSync("src/frontend/components/actions/actionData.ts", "utf8")
        Object.values(KHC_LOOKS).forEach((look) => expect(KHC_STYLES[look.content!.style!]).toBeDefined())
        Object.values(KHC_MACROS).forEach((macro) => {
            macro.triggers.forEach((id) => expect(actionData).toMatch(new RegExp(`\\n\\s+${id}: \\{`)))
            const lookId = macro.actionValues?.start_scene?.id
            expect(KHC_LOOKS[lookId]).toBeDefined()
        })
        expect(KHC_STYLES.khc_style_blank.layers).toEqual([])
    })

    it("seeds the stores once and does not seed again after the operator deletes a Look", () => {
        seedKhcDefaults()
        expect(Object.keys(get(h.stores.scenes))).toHaveLength(8)
        expect((get(h.stores.special) as any).khcDefaultsVersion).toBe(KHC_DEFAULTS_VERSION)

        h.stores.scenes.update((s: any) => {
            delete s.khc_look_video
            return s
        })
        seedKhcDefaults()
        expect((get(h.stores.scenes) as any).khc_look_video).toBeUndefined()
    })

    it("waits for synced settings before seeding", () => {
        vi.useFakeTimers()
        h.stores.loadedState.set([])
        seedKhcDefaults()
        expect(Object.keys(get(h.stores.scenes))).toHaveLength(0)
        h.stores.loadedState.set(["synced_settings"])
        vi.advanceTimersByTime(600)
        expect(Object.keys(get(h.stores.scenes))).toHaveLength(8)
        vi.useRealTimers()
    })
})
