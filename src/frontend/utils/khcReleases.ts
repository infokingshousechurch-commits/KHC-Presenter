// KHC Presenter has its own releases. Never point these at FreeShow.
const KHC_REPO = "infokingshousechurch-commits/KHC-Presenter"
export const KHC_RELEASES_URL = `https://github.com/${KHC_REPO}/releases`
export const KHC_RELEASES_API = `https://api.github.com/repos/${KHC_REPO}/releases`

// true only when "candidate" is a later version than "current" (an older or unreadable version is never an update)
export function isNewerVersion(candidate: string, current: string): boolean {
    const a = parseVersion(candidate)
    const b = parseVersion(current)
    if (!a || !b) return false

    for (let i = 0; i < 3; i++) {
        if (a.numbers[i] !== b.numbers[i]) return a.numbers[i] > b.numbers[i]
    }

    // a finished version is later than its betas
    if (!a.beta || !b.beta) return !a.beta && !!b.beta
    return a.beta.localeCompare(b.beta, "en", { numeric: true }) > 0
}

function parseVersion(version: string) {
    const match = /^(\d+)\.(\d+)\.(\d+)(?:-(.+))?$/.exec(version)
    if (!match) return null

    return { numbers: [Number(match[1]), Number(match[2]), Number(match[3])], beta: match[4] || "" }
}
