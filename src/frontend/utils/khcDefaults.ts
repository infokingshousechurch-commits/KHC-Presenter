// KHC Presenter: default Looks (built on Scenes) and example macros (built on Actions).
// Additive only: an item is created when its id is missing and is never overwritten,
// so operator edits are kept. Seeding runs once per KHC_DEFAULTS_VERSION.

import { get } from "svelte/store"
import type { Action, Scene } from "../../types/Show"
import type { Styles } from "../../types/Settings"
import { actions, loadedState, scenes, special, styles } from "../stores"

export const KHC_DEFAULTS_VERSION = 1

export const KHC_STYLES: { [id: string]: Styles } = {
    khc_style_full: { name: "KHC - Full (background, text, overlays)", layers: ["background", "slide", "overlays"] },
    khc_style_media: { name: "KHC - Media only (no text)", layers: ["background", "overlays"] },
    khc_style_blank: { name: "KHC - Blank", layers: [] }
}

const look = (name: string, style: string): Scene => ({ name, bindings: [], content: { style, overlays: [] } })

export const KHC_LOOKS: { [id: string]: Scene } = {
    khc_look_worship: look("Worship", "khc_style_full"),
    khc_look_preaching: look("Preaching", "khc_style_full"),
    khc_look_scripture: look("Scripture", "khc_style_full"),
    khc_look_announcements: look("Announcements", "khc_style_full"),
    khc_look_video: look("Video", "khc_style_media"),
    khc_look_altar_call: look("Altar Call", "khc_style_full"),
    khc_look_closing: look("Closing", "khc_style_full"),
    khc_look_blank: look("Blank Screen", "khc_style_blank")
}

const macro = (name: string, steps: { id: string; value?: any }[]): Action => {
    const triggers: string[] = []
    const actionValues: { [key: string]: any } = {}
    steps.forEach(({ id, value }) => {
        triggers.push(id)
        if (value) actionValues[id] = value
    })
    return { name, triggers, actionValues }
}

export const KHC_MACROS: { [id: string]: Action } = {
    khc_macro_start_worship: macro("START WORSHIP", [{ id: "start_scene", value: { id: "khc_look_worship" } }]),
    khc_macro_start_preaching: macro("START PREACHING", [{ id: "clear_slide" }, { id: "start_scene", value: { id: "khc_look_preaching" } }]),
    khc_macro_altar_call: macro("ALTAR CALL", [{ id: "start_scene", value: { id: "khc_look_altar_call" } }])
}

function addMissing<T>(current: { [id: string]: T }, defaults: { [id: string]: T }) {
    let added = 0
    Object.entries(defaults).forEach(([id, value]) => {
        if (current[id]) return
        current[id] = JSON.parse(JSON.stringify(value))
        added++
    })
    return added
}

// pure helper (used by tests): returns the merged stores without mutating input
export function mergeKhcDefaults(data: { styles: any; scenes: any; actions: any }) {
    const result = { styles: { ...data.styles }, scenes: { ...data.scenes }, actions: { ...data.actions } }
    const added = addMissing(result.styles, KHC_STYLES) + addMissing(result.scenes, KHC_LOOKS) + addMissing(result.actions, KHC_MACROS)
    return { ...result, added }
}

export function seedKhcDefaults(attempt = 0) {
    if ((get(special).khcDefaultsVersion || 0) >= KHC_DEFAULTS_VERSION) return

    // wait for synced settings (scenes/actions), so a later load does not replace the seeded items
    // (new installs may never report it, so seed anyway after ~20s)
    if (!get(loadedState).includes("synced_settings") && attempt < 40) {
        setTimeout(() => seedKhcDefaults(attempt + 1), 500)
        return
    }

    const merged = mergeKhcDefaults({ styles: get(styles), scenes: get(scenes), actions: get(actions) })
    if (merged.added) {
        styles.set(merged.styles)
        scenes.set(merged.scenes)
        actions.set(merged.actions)
    }

    special.update((a) => ({ ...a, khcDefaultsVersion: KHC_DEFAULTS_VERSION }))
}
