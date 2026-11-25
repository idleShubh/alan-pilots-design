# Alan design system audit (for a hi-fi HTML prototype)

Source: `/Users/idleshubh/.alan/workspace/alan` (shallow clone of tryalan-ai/alan), read-only audit, 2026-11-20.

**Authoritative files** (in priority order):
- `packages/ui/src/styles/tokens.css` — neutrals, radii, spacing, type scale, shadows (the real values)
- `packages/ui/src/styles/semantic-status-tokens.css` — every hue: tones, status, link, chart slots
- `packages/ui/src/chat/thread/design-system/tokens.css` + `conversation.css` — chat transcript
- `apps/web/src/index.css` — shell (sidebar width, canvas, tabs, sidebar rows)
- `DESIGN.md` — rules + a YAML summary. **Caution:** some YAML hex values in DESIGN.md are stale against tokens.css (e.g. dark border `#262626` vs actual `#212121`, dark context-strip `#1E1E1E` vs actual `#171717`). Use the tokens.css values below.

Tokens are stored as **bare HSL triplets** (`--background: 0 0% 100%`) and used as `hsl(var(--background))`. Dark mode = `.dark` class on `<html>` (Tailwind custom variant `dark (&:is(.dark *))`). Alpha tints use `hsl(var(--success) / 0.1)`.

---

## 1. Color tokens

### 1a. Neutrals / surfaces (tokens.css)

| Token | Light (HSL → hex) | Dark (HSL → hex) | Role |
|---|---|---|---|
| `--background` | `0 0% 100%` #FFFFFF | `0 0% 6.5%` #111111 | page / reading canvas |
| `--surface` | = background | = background | alias, same plate |
| `--workspace-rail` (full color, not triplet) | `hsl(0 0% 95%)` #F2F2F2 | `hsl(0 0% 10%)` #1A1A1A | **outer shell / sidebar / tab strip** background |
| `--context-strip` | `0 0% 96.078%` #F5F5F5 | `0 0% 9%` #171717 | muted strips; base for card/popover/muted/secondary |
| `--card`, `--popover`, `--muted`, `--secondary` | = context-strip #F5F5F5 | = context-strip #171717 | cards, menus, user bubble fill |
| `--composer`, `--input` | `0 0% 100%` #FFFFFF | `0 0% 11.765%` #1E1E1E | composer box, inputs |
| `--accent` | `0 0% 92.157%` #EBEBEB | = composer #1E1E1E | outline-button hover |
| `--foreground`, `--card-foreground`, `--popover-foreground` | `0 0% 4%` #0A0A0A | `0 0% 98%` #FAFAFA | primary text |
| `--document-foreground` | `0 0% 20%` #333333 | `0 0% 90%` #E6E6E6 | doc canvas body ink |
| `--muted-foreground` | `0 0% 40%` #666666 | `0 0% 55%` #8C8C8C | secondary/muted text, icons |
| `--secondary-foreground`, `--accent-foreground` | `0 0% 8%` #141414 | `0 0% 98%` #FAFAFA | |
| `--primary` | `0 0% 9%` #171717 | `0 0% 98%` #FAFAFA | **"brand"/primary action is neutral near-black / near-white** |
| `--primary-foreground` | `0 0% 98%` #FAFAFA | `0 0% 9%` #171717 | |
| `--border` | `0 0% 90%` #E6E6E6 | `0 0% 13%` #212121 | all borders/dividers |
| `--ring` | `0 0% 45%` #737373 | `0 0% 62%` #9E9E9E | focus ring (used at /0.55 or /0.4 alpha) |
| `--interactive-hover` (full color) | `rgb(0 0 0 / 0.06)` | `rgb(255 255 255 / 0.08)` | hover fill on rows/buttons |
| `--interactive-active` (full color) | `rgb(0 0 0 / 0.10)` | `rgb(255 255 255 / 0.12)` | selected row / pressed |
| `--shadow-sm/md/lg/xl` | `0 0% 0% / .04 /.08 /.12 /.16` | `0 0% 0% / .3 /.4 /.5 /.6` | neutral elevation alpha |

There is **no brand hue in product chrome**. Accent = contrast + weight. Selection = `interactive-active`. Primary button = near-black (light) / near-white (dark).

### 1b. Hue tones + status (semantic-status-tokens.css)

All six tones are equal OKLCH lightness/chroma per theme, so none shouts.

| Token | Light | Dark |
|---|---|---|
| `--tone-red` | `3 41% 49%` #B04F4A | `4 59% 67%` #DC8079 |
| `--tone-amber` | `38 100% 31%` #9E6400 | `36 55% 53%` #C99445 |
| `--tone-green` | `151 74% 30%` #14854E | `143 36% 54%` #5FB480 |
| `--tone-blue` | `213 55% 48%` #3774BE | `214 70% 66%` #6CA0E5 |
| `--tone-purple` | `257 36% 54%` #775FB4 | `255 55% 72%` #A490DF |
| `--tone-pink` | `329 37% 48%` #A84D7C | `331 49% 67%` #D482A9 |
| `--avatar-tile-alpha` | `0.22` | `0.28` |

Semantic aliases (same in both themes, they point at the tone):
- `--danger: var(--tone-red)` — error dots/icons/text
- `--destructive`: light `359 62% 49%` #CA2F32 / dark `1 61% 56%` #D34D4A — **only** solid destructive button fill
- `--success: var(--tone-green)`; `--warning: var(--tone-amber)`; `--info: var(--tone-blue)`; `--merged: var(--tone-purple)`; `--tertiary: var(--tone-pink)`; `--annotation: var(--tone-blue)`
- `--link: var(--tone-blue)`; `--link-hover`: light `213 60% 40%` #2960A3 / dark `214 80% 74%` #88B6F2
- `--selection: var(--tone-blue)`; `--highlight: var(--tone-amber)`
- `--mode-agent/plan: blue`, `--mode-test: red`, `--mode-ask: purple`, `--mode-review: amber`
- `--diff-add(-bg): green`, `--diff-remove(-bg): red`
- `*-foreground` on status fills: light `0 0% 98%`; dark `0 0% 9%` (dark text on bright tone)

### 1c. Chart slots (order matters, CVD-validated; do not reorder)

| | Light | Dark |
|---|---|---|
| `--chart-1` | `213 68% 50%` #2977D6 | `215 89% 66%` #5B9BF5 |
| `--chart-2` | `17 70% 50%` #D95926 | `16 85% 65%` #F2825A |
| `--chart-3` | `159 73% 36%` #199F70 | `153 51% 52%` #46C38B |
| `--chart-4` | `44 100% 36%` #B88700 | `40 77% 61%` #E8B54F |
| `--chart-5` | `338 61% 58%` #D55382 | `332 72% 70%` #EA7BAF |
| `--chart-muted` | `45 3% 52%` #888681 | same |

Charts draw a see-through tint fill with a full-strength edge.

### 1d. Categorical identity colors (`packages/shared/src/constants/colors.ts`)

For labels/avatars/categories only (never the `*Bright` or `yellow`): slate #7280a0, blue #5583b5, cyan #3a92a8, teal #4895a5, tealDeep #2e9e80, green #3d9170, purple #7e6db2, dubaiPurple #6366f1 (team/avatar fallback), violet #8b6bbf, indigo #6b75d6, gold #b08a45, orange #c27058, red #c25858, pink #b25a8a, pinkMuted #b86078.

### 1e. Optional palettes (appearance.css, opt-in via `html[data-appearance-palette=…]`)

Default is the neutral one above. Alternatives: `warm` (light bg `36 24% 98%`, dark `27 11% 7%`), `clay` (paper: light bg `48 33.3% 97.1%`, dark `60 2.7% 14.5%`), `charcoal` (dark bg `40 2.4% 9.8%`, rail `40 2.2% 12.4%`, composer `40 2.5% 15.3%`, fg `45 18% 92%`), plus `high-contrast`. Use the default for the prototype.

---

## 2. Typography

**Families** (`tokens.css`):
- UI + headings: `--font-sans` = `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- **Chat transcript reads in the system face**: `--font-chat-reading` = `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` (on macOS = SF Pro)
- Document canvas: system face too (`--font-document`)
- Mono: `--font-mono` = `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
- Code surfaces (diffs/editor): `--font-code` = `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Monaco, Consolas, monospace`

**Loading:** self-hosted, `apps/web/src/styles/fonts.css` — Inter variable (opsz, 100–900) and JetBrains Mono, Fontsource 5.3.0 builds of Google Fonts v20, woff2 files under `apps/web/src/styles/fonts/`. For a prototype: Google Fonts `Inter:opsz,wght@14..32,100..900` + `JetBrains Mono` work.

**Type register** (one ratio: 11 / 13 / 15 / 18 / 21.5 / 26). Letter-spacing 0 except as noted. Hierarchy below `reading` comes from **weight and color, not more sizes**.

| Token / class | Size | Line-height | Tracking | Use |
|---|---|---|---|---|
| `text-eyebrow` | 11px | 1.45 | 0.025em | labels, timestamps, counts, badges |
| `text-row` | 13px | 1.4 | 0 | sidebar rows, chrome, secondary UI |
| `text-code` | 12.5px | 1.5 | 0 | code |
| `text-reading` | 15px | 1.5 | -0.006em | prose |
| `text-title` | 18px | 1.35 | -0.008em | |
| `text-section` | 21.5px | 1.28 | -0.014em | |
| `text-page` | 26px | 1.2 | -0.018em | page heading |
| document body / title | 16px/1.5; title 40px/1.2 bold; h1 30, h2 24, h3 20 | | | doc canvas |

**Chat** (`--chat-*`): prose 15px, line-height **1.6**, system font, color = foreground. Activity/tool rows 13px (`--chat-activity-text-size` = base-2), meta 12px (`--chat-text-xs`), activity icon 14px, chat code size = 13.5px mono at 1.6. Paragraph gap 14px; list-item gap 4px; **turn gap 24px**; gap inside a turn 16px. Headings in replies: h1 1.333em (20px), h2 1.133em (17px), h3+ 1em, weight 600, 20px above / 4px below. Inline code: chip at 0.84em mono, `padding .1em .35em`, radius 4px, bg `hsl(var(--foreground)/0.07)`. File reference pills: 0.875em, same 7% fg tint, hover 12%.

**Weights in practice:** 400 regular body/rows; 500 (`font-medium`) for buttons, active tab, team switcher, sidebar section labels; 600 (`font-semibold`) headings, composer picker labels, count badges. Dark mode turns on grayscale antialiasing (`-webkit-font-smoothing: antialiased`) to stop bloom; light uses subpixel.

Sidebar section label: 12px (`text-xs`) medium, muted-foreground. Sidebar row: 13px regular muted → foreground on hover/selected. Tabs: 12px (`text-xs`). Buttons: 14px medium (default), 12px for xs.

---

## 3. Radius, spacing, shadow, borders, density

**Radii:** `xs 4px`, `sm 6px`, `md 8px`, `lg = --radius 12px`, `xl 16px`, `2xl/xxl 24px`, `pill 9999px`. `--workspace-canvas-radius: 16px`. Rule: **radius follows control height** — 16–20px→4px, 24px→6px, 28–32px→8px, 36–44px→12px. Cards & dialogs 24px. Only badges, avatars and status dots are pills. No pill buttons.

**Spacing scale** (`--spacing-app-*`): 4, 8, 12, 16, 24, 32, 48, 96 px. Tailwind 4px grid otherwise.

**Shadows** (always neutral black alpha, never colored glow):
- `shadow-colored-sm`: `0 1px 2px 0 hsl(var(--shadow-sm))`
- `shadow-colored-md`: `0 4px 6px -1px hsl(var(--shadow-md))`
- `shadow-colored-lg`: `0 10px 15px -3px hsl(var(--shadow-lg))`
- `shadow-colored-xl`: `0 20px 25px -5px hsl(var(--shadow-xl))` (popovers/menus/dialogs)

**Borders:** 1px `hsl(var(--border))` everywhere (`* { border-color: border }`). Borders reserved for inputs, separators, focus, selected states, overlays; ordinary cards use tone contrast + light shadow. Focus: `outline: 2px solid hsl(var(--ring)/0.55); outline-offset: 2px` on `:focus-visible` only (shell rows use -2px inset).

**Density:**
- Sidebar nav row: **28px** (`h-7`), `px-2`, radius 6px (`rounded-sm`), 13px text, gap 8px, rows stacked with `gap-1` (4px). Hover `interactive-hover` + fg text; active `interactive-active` + fg text.
- Sidebar section padding `px-1.5` (6px); section header row `pb-1`, label `px-2 text-xs font-medium`; sections `mb-3` (compact) / `mb-4`; section children `space-y-0.5` (2px).
- Teammate row: Button `size="menu"` → `px-2 py-1.5 rounded-lg text-xs`; avatar 24px + name `text-row` + trailing eyebrow meta.
- Buttons: default 32px (`h-8 px-4`, radius 8px), sm/xs 28px, xxs 24px, field 36px, lg 44px; icon 32/28/24px.
- Inputs/selects: 28 / 36 / 44px. Menu item: 28px, `px-2 py-1.5 text-xs rounded-lg`.
- Badges: pill, 12px text, `6px 12px` padding. Card: radius 24px, padding 16px. Dialog: max 512px, radius 24px, padding 16px, overlay `rgba(0,0,0,.5)`.
- Toast: bottom center, 12px text, 8px radius, popover colors.

**Motion:** fast 120ms, base 200ms, slow 300ms; `--ease-out: cubic-bezier(0.22,1,0.36,1)`; soft `cubic-bezier(0.16,1,0.3,1)`. Desktop menus fade 100ms, no zoom. Streaming blocks fade in once over 600ms.

---

## 4. App shell layout

```
┌ workspace-rail (#F2F2F2 / #1A1A1A) ───────────────────────────────────────────────┐
│ Sidebar 270px          │ Tab strip (window tabs, h-9 36px, flush on rail)          │
│ (16.875rem; 220–480     ├──────────────────────────────────────────────────────────┤
│  resizable; collapsed   │ ┌ workspace-canvas: bg background, 1px border, r=16px ┐  │
│  44px)                  │ │ session header h-11 (44px)                         │  │
│ titlebar 44px           │ │ chat column max-w-3xl (768px) centered │ right    │  │
│ team switcher h-8       │ │   px-4 / @md px-6 / @3xl px-10         │ panel    │  │
│ nav rows 28px           │ │   transcript…                          │ 520px def│  │
│ Teammates section       │ │   composer (docked bottom)             │ min 360  │  │
│ …                       │ └──────────── 8px inset right & bottom (mr-2 mb-2) ─┘  │
└────────────────────────┴──────────────────────────────────────────────────────────┘
```

- **Outer shell** (`.workspace-theme`): Inter, bg `var(--workspace-rail)`. Sidebar and tab strip sit directly on the rail color (no own fill/border).
- **Sidebar:** `--shell-sidebar-width: 16.875rem` (270px), min 220, max 480 (resizable). Collapsed rail = `--shell-chrome-size` = 44px (DESIGN.md says 52; CSS is 44). Top titlebar band 44px (macOS traffic lights). Workspace header `pt-1 pb-3`. Content scroll area with bottom mask fade. Mobile: 256px drawer.
- **Canvas:** routed content is one floating card: `border-radius: 16px; border: 1px solid border; background: background;` inset `8px` from right and bottom (sidebar side is flush). Center min width 320px.
- **Window tab strip** (`TabStrip.tsx` + `.workspace-tab`): tabs `h-9` (36px), `min-w-24 max-w-[200px]`, `pl-3 pr-3`, 12px text, 14px icon, gap 8px, no dividers. Inactive: flat, muted text, hover → foreground. **Active tab** takes the canvas fill (`background`) + border on top/sides with 12px top radius, and draws 12px concave "flares" at the bottom corners so it merges into the canvas below (Chrome-style). Close `×` appears on hover (always on active).
- **Session header:** `h-11` (44px), bg surface. Toolbar icon buttons 28px rounded-square hover tiles. Generic page header `min-h-14` (56px) with bottom border.
- **Right workspace panel** (Work / Agents / Browser / Terminal / Files / Artifacts…): default **520px**, min 360, resizable. Its header is a tab row (`SessionWorkspaceTabStrip` + `TaskTab`): pill tabs `h-7` (28px), `rounded-md` (8px), `pl-2 pr-2`, 12px medium, 14px icon, gap 6px; selected = `bg-interactive-hover text-foreground`; unselected = muted, hover `interactive-hover/50`; optional count in eyebrow muted; trailing `+` add-tab menu. Pane header class: `h-9 px-3 bg-surface`. Session rail elsewhere 320px.
- **Chat column:** `max-w-3xl` (768px) centered, `px-4 → 24px → 40px` by container width, top/bottom padding 24px. The composer dock area behind it is `bg-surface` limited to the column with an upward fade.

### Chat transcript

- **User message = bubble**, right-aligned: `max-width: 85%`, fit-content, `padding: 12px 16px`, `background: hsl(var(--muted))` (#F5F5F5 / #171717), `border-radius: 16px`, no border. Long ones collapse at 8 lines with a fade. In multi-sender (shared/team) threads, the sender's avatar (20px) sits in a 28px gutter at bottom-right and that bubble corner tightens to 6px; grouped consecutive bubbles also tighten adjoining corners to 6px.
- **Agent reply = no bubble.** Plain prose on the canvas, full column width, system font 15/1.6, foreground color. In shared threads Alan's avatar (black disc "mark", 20px, 1px fg/25% ring in dark) sits in a 28px left gutter.
- **Message actions** (copy, reply, time): muted 12px row under the message, hidden until hover (opacity), always visible on touch.
- **Working envelope / tool rows:** One collapsed "Working" row per turn: `[3×3 dot state-mark] Working for 31s · 1.3k tokens` in muted 13px, chevron rotates 90° on open. Opened, it lists activity rows (gap 8px). Each tool row = `.ds-disclosure-trigger`: 14px icon + title (ellipsized, max 50% when a detail follows) + detail at 70% opacity, muted, 13px, no background, chevron arrow appears on hover only. Tool calls never auto-open. Expanded output: no border, padding 8px, mono 13.5px/1.6, background is a fade-in gradient to `muted`, bottom radius 6px, scrolls at 20rem. Thoughts: collapsed "Thinking/Thought" row with one-line muted preview. Consecutive tool calls fold into a counted row ("Read 3 files and ran 2 commands"). Failures: destructive text. Subagents: "Delegated to 3 agents · 1 running" line that opens the Agents tab in the right panel.
- **Code blocks:** one bordered card (1px border, radius 12px, bg card), muted mono language label, Shiki highlight, copy on hover, no line numbers.
- **Tables:** no outer frame, muted regular headers, subtle row dividers.
- **Compaction divider:** centered label with 1px border lines either side.

### Composer anatomy (`packages/ui/src/chat/composer/*`)

- Shell: `rounded-xl` (16px), `p-px`, Inter. Chrome layer: `bg-composer` (#FFF / #1E1E1E), **light:** `border border-border/50` + `shadow-colored-sm`; **dark:** no border, no shadow (fill contrast only). Plan mode: 2px dotted outline `foreground/40`. Drag-over: `border-info/60 bg-info/5`.
- Optional top row (collapsing): session setup (execution target, repo, project pickers).
- Editor (TipTap/ProseMirror): `px-4 pt-3.5 pb-1.5`, `min-h-14` (56px), max 160px then scrolls, 14px (`text-sm`), line-height 1.5, placeholder `muted-foreground/70` ("Ask anything...").
- Toolbar row: `px-3.5 pb-3 pt-1`, space-between, gap 6px.
  - Left: `+` attach button 28×28, radius 6px, muted icon 14px, hover `bg-muted/60`.
  - Right: context pickers (agent/model, effort) — `composerPickerTriggerClass`: `h-7 px-2 rounded-sm text-xs font-semibold text-foreground`, borderless, hover `interactive-hover/60`; then the **send button**: 28×28, radius 6px, `bg-foreground text-background` (black square w/ white ArrowUp 14px in light; inverse in dark), hover opacity .8; disabled = `bg-muted text-muted-foreground/40`. While running it becomes Stop (filled square 12px).
- Context chips above (`mb-2 gap-1.5`), footer context below at 95% width.

---

## 5. TeammateAvatar and presence

File: `apps/web/src/shared/components/TeammateAvatar.tsx`.

- Draws a **paper-cut portrait bust** (`<img>` webp, `object-contain`, 90% of tile, anchored bottom, `dark:brightness-90`) on a **rounded-square colored tile** (not a circle).
- 8 portraits: `apps/web/src/shared/assets/portraits/paper-01.webp … paper-08.webp` (source sheet `apps/web/src/shared/assets/source/paper-cut-portraits.png`, 1536×1024). Each has a fixed tile tone: 01 purple, 02 blue, 03 pink, 04 green, 05 blue, 06 green, 07 blue, 08 purple.
- Tile color = `hsl(var(--tone-X) / var(--avatar-tile-alpha))` → classes `bg-avatar-green|blue|purple|pink` (alpha .22 light, .28 dark). E.g. light blue tile = `hsl(213 55% 48% / .22)`.
- Sizes: `sm` 24px r=8px (`rounded-md`) — sidebar; `md` 32px r=12px; `lg` 40px r=12px; `xl` 64px r=24px.
- Assignment: hash of teammate ID (`hash*31+char`, mod 8) unless user chose `avatarId`. Fallback on image error: `UserAvatar` (circle, initials, categorical color at ~12% wash `#RRGGBB1f` with colored initials; sizes 20/24/32/40/56).

**Presence** (`packages/api-hooks/src/teammate-tree.ts`): `working` "Working", `waiting` "All quiet", `needs_you` "Needs you", `paused` "Paused". There is **no classic green/grey dot on the avatar.** The sidebar teammate row shows a trailing indicator instead:
- open asks → amber count pill: `h-4.5 min-w-4.5 rounded-full bg-warning/15 text-warning text-xs font-semibold px-1`
- working → `SessionStateMark look="running"` at 16px
- paused → text "Paused" (eyebrow, muted)
- else → relative age ("3m"), 11px muted tabular-nums.

**SessionStateMark** (`packages/ui/src/session-sidebar/rows/SessionStateMark.tsx`): a **3×3 grid of 3px round dots, 2px gap**, inside a 20px box. Looks:
- `running`: all dots fg @12%, center @30%, a light chases around the ring (trail animation)
- `working`: all fg dots, diagonal wave (opacity .16→.95, scale .82→1, 1.6s, 140ms per diagonal)
- `needs_you`: amber dots @32%, center amber 100% breathing (2.4s)
- `failed`: red @14% with an X (corners+center) @85%
- `unread`: all fg @85%
- `waiting_other`: amber ring @32%, center empty
- `idle`: muted-foreground @26%

Chat-level small status: `.ds-status-dot` 5px circle in currentColor with tone classes (success/warning/danger).

---

## 6. Icons and brand assets

**Icons:** two libraries coexist.
- `lucide-react` ^1.59 — dominant (~730 imports): e.g. `Inbox, ListChecks, ClipboardList, BookOpen, ChartNoAxesCombined, SquarePen, Ellipsis, Pin, Plus, X, Copy, ArrowUp, Square, ChevronLeft/Right/Down, Search, Menu, Sun, Moon, Monitor, User`.
- `reicon-react` ^1.2.5 — newer, deep-import per icon (~84 imports): `import { ChevronRight } from "reicon-react/icons/ChevronRight"`. Used: ArrowRight, ArrowLeft, ChevronRight, ChevronDown, Check, Copy, Link, Globe, Sun, Moon, Stop, PenSquare, Xmark, Search, Reply, Refresh, Play, Pause, PinTack, MoreH, Minus, Maximize, Layout, Layers, History, Gallery, Folder/FolderOpen/FolderAdd, FileText, FileDownload, Edit, Download, Document, Trash, TerminalSquare, UnorderedList, Undo, Login, LinkBroken.
- Sizes: 14px (`size-3.5`) in tabs, sidebar chevrons, composer, headers; 16px (`size-4`) default inside Buttons; color usually `text-muted-foreground`, stroke style (Lucide 2px stroke). For a static prototype, Lucide via CDN (`lucide` UMD or inline SVG) is the faithful choice.
- Custom: `apps/web/src/shared/components/icons/SidebarToggleIcon.tsx` (`SidebarToggleIcon`, `SidebarNewIcon`), `SquarePlusMinusIcon.ts`.

**Brand / mascot assets:**
- `apps/web/public/alan-mark.svg` — **the Alan mark**: three rounded pills (viewBox 0 0 11 12; rects x0 y3 3×9, x4 y0 3×6, x8 y3 3×9, rx 1.5), `fill=currentColor`. React copy: `apps/web/src/shared/components/AlanMark.tsx`.
- `apps/web/public/logo.png` — 500×500 app logo (used 24px in mobile header next to "Alan" 16px semibold).
- `apps/web/public/buddy.gif` — 640×640 animated GIF (closest thing to a mascot; not referenced in web src).
- `apps/web/public/icon.svg` — generic clock-ish icon (circle + hands).
- `apps/web/public/happy_mac.svg`, `sad_mac.svg` — empty/error illustrations.
- `apps/web/public/release-art/app-light.jpg`, `app-dark.jpg` (app screenshots, useful visual reference!), `speckle.png` (grain mask).
- `apps/web/public/github/view-in-alan-v1.svg` badge; `apps/web/public/plugin-logos/*` (third-party integration logos).
- `apps/web/src/shared/assets/portraits/paper-0{1..8}.webp` — teammate portraits.
- `packages/ui/src/assets/brand/microsoft-teams(.svg|-dark.svg)`.
- `apps/landing/assets/images/{context,review,sessions}.png` (marketing screenshots).
- `design/illustrations/alan-fieldwork/` — generator + docs for 13 editorial illustrations (output lives in `apps/docs/public/illustrations/alan-fieldwork/v1/`); marketing palette: citron `#DDEC9C`, cyan `#8BCBD5`, paper `#FAFAF8`, graphite `#20211F`. Explicitly **"no robot mascots"**. These are marketing, not product chrome.
- `design/docs-video/` — Remotion project for docs video.

---

## 7. DESIGN.md rules worth honoring

- Calm devtool/dashboard feel, not a marketing page. **Density is intentional**; decoration must not compete with work content.
- **Neutral chrome**: emphasis via contrast and weight, never a brand hue. No violet/blue/pink broad chrome, no gradients, no glows. Never red for primary actions.
- Hue only for state, on small things: dots, icons, small badges, chart marks, links, diff markers. Tints via alpha (`bg-success/10`, `border-warning/30`).
- Status mapping: danger = failed; success = done/passing/connected; warning = pending/needs attention; info = informational/running/local; merged (purple) = merged PR / agent identity.
- Selected rows use `interactive-active`, never a surface token. Use cards for grouped panels, not for every row. Prefer dense rows.
- Radius is a function of height; no pill buttons; only badges/avatars/dots are pills.
- Depth: opaque surface contrast first, then restrained neutral shadow. Popovers/dialogs/menus may use stronger elevation.
- Focus rings `:focus-visible` only, neutral gray, never brand.
- Desktop (Electron) is macOS-native: arrow cursor on controls, chrome labels not selectable, menus fade 100ms with no zoom/slide, sidebar collapses without width animation.
- Monospace only for code, paths, branch names, IDs, terminal output, shortcuts, aligned numbers.
- Tooltips open after 200ms.
- Onboarding/illustrations: no big colored fills, halos, gradients, background logos, celebratory medallions, sparkles, fabricated activity.
- Live status copy: "Working for 31s · 1.3k tokens", "Delegated to 3 agents · 1 running", "Ran 3 agents · 7m 34s", background tasks "label · 12m" (warning-toned past 10 min). Middle-dot `·` separators throughout.

---

## 8. Ready-to-paste CSS (static prototype)

Values are the resolved hex/rgba of the real tokens (default neutral palette).

```css
/* Fonts: <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet"> */
:root {
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-reading: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; /* chat transcript */
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  /* surfaces */
  --rail: #F2F2F2;            /* outer shell, sidebar, window tab strip */
  --background: #FFFFFF;      /* canvas, active tab */
  --muted: #F5F5F5;           /* card, popover, user bubble, context strip */
  --composer: #FFFFFF;        /* composer, inputs */
  --accent: #EBEBEB;
  /* text */
  --foreground: #0A0A0A;
  --muted-foreground: #666666;
  --document-foreground: #333333;
  /* primary (neutral) */
  --primary: #171717;
  --primary-foreground: #FAFAFA;
  /* lines + states */
  --border: #E6E6E6;
  --ring: #737373;
  --hover: rgba(0, 0, 0, 0.06);
  --active: rgba(0, 0, 0, 0.10);
  /* status */
  --danger: #B04F4A;
  --destructive: #CA2F32;
  --success: #14854E;
  --warning: #9E6400;
  --info: #3774BE;
  --merged: #775FB4;
  --pink: #A84D7C;
  --link: #3774BE;
  --link-hover: #2960A3;
  /* avatar tiles (tone @ 22%) */
  --avatar-green: rgba(20, 133, 78, 0.22);
  --avatar-blue: rgba(55, 116, 190, 0.22);
  --avatar-purple: rgba(119, 95, 180, 0.22);
  --avatar-pink: rgba(168, 77, 124, 0.22);
  /* charts */
  --chart-1: #2977D6; --chart-2: #D95926; --chart-3: #199F70; --chart-4: #B88700; --chart-5: #D55382; --chart-muted: #888681;
  /* elevation */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.08);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.16);
  /* radii + layout */
  --r-xs: 4px; --r-sm: 6px; --r-md: 8px; --r-lg: 12px; --r-xl: 16px; --r-2xl: 24px;
  --sidebar-w: 270px; --chrome-h: 44px; --panel-w: 520px; --chat-max: 768px; --canvas-inset: 8px;
  /* type */
  --t-eyebrow: 11px; --t-meta: 12px; --t-row: 13px; --t-code: 12.5px; --t-reading: 15px;
  --t-title: 18px; --t-section: 21.5px; --t-page: 26px;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.dark {
  --rail: #1A1A1A;
  --background: #111111;
  --muted: #171717;
  --composer: #1E1E1E;
  --accent: #1E1E1E;
  --foreground: #FAFAFA;
  --muted-foreground: #8C8C8C;
  --document-foreground: #E6E6E6;
  --primary: #FAFAFA;
  --primary-foreground: #171717;
  --border: #212121;
  --ring: #9E9E9E;
  --hover: rgba(255, 255, 255, 0.08);
  --active: rgba(255, 255, 255, 0.12);
  --danger: #DC8079;
  --destructive: #D34D4A;
  --success: #5FB480;
  --warning: #C99445;
  --info: #6CA0E5;
  --merged: #A490DF;
  --pink: #D482A9;
  --link: #6CA0E5;
  --link-hover: #88B6F2;
  --avatar-green: rgba(95, 180, 128, 0.28);
  --avatar-blue: rgba(108, 160, 229, 0.28);
  --avatar-purple: rgba(164, 144, 223, 0.28);
  --avatar-pink: rgba(212, 130, 169, 0.28);
  --chart-1: #5B9BF5; --chart-2: #F2825A; --chart-3: #46C38B; --chart-4: #E8B54F; --chart-5: #EA7BAF;
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.4);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.6);
}
.dark, .dark body { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }

/* Key recipes */
body { font: 400 var(--t-row)/1.4 var(--font-sans); color: var(--foreground); background: var(--rail); }
.canvas { background: var(--background); border: 1px solid var(--border); border-radius: var(--r-xl); margin: 0 var(--canvas-inset) var(--canvas-inset) 0; }
.nav-row { height: 28px; padding: 0 8px; border-radius: var(--r-sm); display: flex; align-items: center; gap: 8px; color: var(--muted-foreground); font-size: var(--t-row); }
.nav-row:hover { background: var(--hover); color: var(--foreground); }
.nav-row[aria-current] { background: var(--active); color: var(--foreground); }
.section-label { padding: 0 8px 4px; font-size: 12px; font-weight: 500; color: var(--muted-foreground); }
.user-bubble { margin-left: auto; max-width: 85%; width: fit-content; padding: 12px 16px; background: var(--muted); border-radius: var(--r-xl); }
.transcript { font: 15px/1.6 var(--font-reading); color: var(--foreground); }
.tool-row { display: flex; gap: 6px; align-items: center; font-size: 13px; color: var(--muted-foreground); }
.composer { background: var(--composer); border: 1px solid color-mix(in srgb, var(--border) 50%, transparent); border-radius: var(--r-xl); box-shadow: var(--shadow-sm); }
.dark .composer { border-color: transparent; box-shadow: none; }
.send { width: 28px; height: 28px; border-radius: var(--r-sm); background: var(--foreground); color: var(--background); }
.teammate-avatar { width: 24px; height: 24px; border-radius: 8px; display: inline-flex; align-items: flex-end; justify-content: center; overflow: hidden; }
.teammate-avatar img { width: 90%; height: 90%; object-fit: contain; }
.dark .teammate-avatar img { filter: brightness(.9); }
:focus-visible { outline: 2px solid color-mix(in srgb, var(--ring) 55%, transparent); outline-offset: 2px; }
```
