# KHC Presenter — Build Status

**King's House Church · The Office of the Bishop**
ONE CHURCH | ALL NATIONS | ONE FAMILY | ONE GOD

Status scale: **Not Started** · **In Progress** · **Built** · **Tested** · **Verified**

- **Built** = the code exists in this repository. It has not yet been tested in a KHC build.
- **Tested** = automated or manual software tests passed.
- **Verified** = confirmed in a live service or against the real equipment.

Nothing below is marked Tested or Verified unless a test result is recorded here.

---

## Foundation (audited 2026-12-23)

| Item | Finding |
|---|---|
| Codebase | Fork of FreeShow v1.6.8 (GPL-3.0): Electron + Svelte + TypeScript |
| Decision | Extend the existing project. No Kotlin rewrite. ProPresenter migration dropped: KHC no longer uses ProPresenter. |
| Packaging | `config/building/electron-builder.yaml` already set: appId `org.kingshousechurch.presenter`, product **KHC Presenter** |
| CI | `.github/workflows`: build (Windows), build-mac, ci, playwright, release |
| Updates | Update check reads KHC-Presenter GitHub releases (`src/frontend/utils/checkForUpdates.ts`) |
| Licence | GPL-3.0. Keep `LICENSE` and the upstream credit; the source must stay public. |

## Modules

"Inherited" means the feature already exists in the FreeShow code this project is built on.

| # | Module | Status | Notes |
|---|---|---|---|
| 1 | Presentation workspace | Built (inherited) | Shows, slide editor, thumbnails, layers, transitions, templates, undo/redo, autosave |
| 2 | Song library | Built (inherited) | Groups (verse/chorus/bridge…), arrangements via layouts, categories, search |
| 3 | Bible / scripture | Built (inherited) | Multiple translations, offline import (OSIS, Zefania, Beblia, etc.). KHC Bible button added. |
| 4 | Media library | Built (inherited) | Folders, thumbnails, search, tags |
| 5 | Video playback | Built (inherited) | Play/pause/seek/loop/volume. 4K not tested. |
| 6 | Audio playback | Built (inherited) | Playlists, fades, output device selection |
| 7 | Multi-screen outputs | Built (inherited) | Independent outputs, NDI, OMT, transparent output |
| 8 | Looks | In Progress | Output styles and Scenes cover part of this. A KHC Looks manager is not built. |
| 9 | Stage display | Built (inherited) | Stage layout designer; browser and second-screen stage |
| 10 | Props | In Progress | Overlays cover part of this. A dedicated Props manager is not built. |
| 11 | Messages | In Progress | Overlays and variables cover part of this. A dedicated Messages panel is not built. |
| 12 | Announcement layer | In Progress | Overlays and timers cover part of this |
| 13 | Macro builder | Built (inherited) | "Actions": multi-step, triggers, shortcuts, MIDI, REST. KHC example macros not created. |
| 14 | Automation engine | Built (inherited) | Action triggers and emitters |
| 15 | Timeline editor | Built (inherited) | Timeline component present |
| 16 | Playback markers | Built (inherited) | Media markers present. Trigger coverage not checked. |
| 17 | Calendar / scheduling | Built (inherited) | Calendar plus Planning Center import |
| 18 | MIDI | Built (inherited) | Input and output, MIDI learn |
| 19 | OSC | Built (inherited) | OSC API present |
| 20 | Lighting / DMX | Not Started | No DMX or Art-Net output. MIDI and OSC lighting are possible via Actions. |
| 21 | Timecode | Built (inherited) | `src/electron/timecode` |
| 22 | Stream Deck / controllers | Built (inherited) | Bitfocus Companion support, HID |
| 23 | Local API | Built (inherited) | REST, WebSocket, OSC API |
| 24 | Network link | Not Started | Multi-computer sync not built |
| 25 | Remote control | Built (inherited) | Browser remote, controller and stage servers (`src/server`) |
| 26 | vMix | In Progress | Use NDI or transparent browser output. No vMix API integration yet. |
| 27 | Blackmagic ATEM | Built (inherited) | `src/electron/blackmagic`. Not tested on the ATEM Television Studio HD. |
| 28 | Behringer WING | Not Started | Planned through OSC and MIDI Actions. Not tested on the WING. |
| 29 | OBS | Built (inherited) | OBS page and actions |
| 30 | Digital Preaching Board | In Progress | A draw/whiteboard component exists. iPad / Apple Pencil workflow not built. |
| 31 | Smart live presentation | In Progress | AI and speech code present. Offline speech matching not checked. |
| 32 | Masks / custom objects | Built (inherited) | Item masks and layering present |
| 33 | Plugin manager / SDK | Not Started | |
| 34 | Import | Built (inherited) | ProPresenter, EasyWorship, OpenLP, PowerPoint, PDF, ChordPro and more |
| 35 | Export | Built (inherited) | Show, project and PDF export |
| 36 | Database | Built (inherited) | Local JSON stores. No SQL database. |
| 37 | Autosave | Built (inherited) | Autosave and backups |
| 38 | Backup and restore | Built (inherited) | Not tested |
| — | Roles and security | Not Started | Profiles exist. Role-based permissions not built. |
| — | KHC service templates | Not Started | King's Morning Glory, Worship, Preaching, Altar Call, Announcements |

## Change log

### 2026-12-23 — Stage 1: KHC branding (branch `claude/khc-branding-stage1`)

Files changed:
- `src/frontend/components/main/Top.svelte`: title bar shows "KHC Presenter"
- `src/frontend/components/main/ProfileSelector.svelte`: profile screen shows "KHC Presenter"
- `src/frontend/components/settings/tabs/defaultThemes.ts`: default theme changed to royal purple, gold and white (was grey)
- `src/frontend/components/settings/tabs/Outputs.svelte`, `src/electron/ndi/NdiSender.ts`, `src/electron/omt/OmtSender.ts`: default NDI and OMT source name is "KHC Presenter NDI/OMT"
- `src/frontend/components/main/popups/NewUpdate.svelte`, `UpdateManager.svelte`: the download button opens KHC-Presenter releases instead of FreeShow's website

Not changed on purpose: the `Documents/FreeShow` data folder and the package `name`. Changing them would hide existing shows and settings.

Test results: see the Test results table below.

## Test results

| Date | Test | Result |
|---|---|---|
| 2026-12-23 | `svelte-check`, before vs after the branding change | Pass: 349 errors both times, all pre-existing; none added |
| 2026-12-23 | `tsc` (electron) on NdiSender/OmtSender | Pass: no errors in changed files |
| 2026-12-23 | Production frontend build (`vite build`) | Pass: bundle contains "KHC Presenter", the purple theme, and no FreeShow download link |
| — | Launch the app on Windows/macOS and look at it | Not done yet: needs a church computer or a CI build |

## Next work (in order)

1. KHC Looks manager (Worship, Preaching, Scripture, Announcements, Video, Altar Call, Closing, Blank)
2. KHC example macros: START WORSHIP, START PREACHING, ALTAR CALL
3. KHC service templates (King's Morning Glory and others)
4. Props and Messages panels
5. Behringer WING OSC profile, then vMix API integration
6. DMX / Art-Net output (needs hardware for verification)
7. Roles and permissions
