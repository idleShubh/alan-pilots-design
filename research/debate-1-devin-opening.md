# Debate 1: Opening brief for the Devin approach

Advocate: Devin Bots. Sources: `devin-teardown.txt`, `capy-teardown.txt` (§13), `alan-teammates-audit.md` (cited below as "Audit §n").

## The thesis in one paragraph

The founders' constraints are Devin's design. Devin's design rests on three ideas: plain Sessions and persistent Teammates sit side by side, the core metaphor is an intern you manage who can grow into a lead running a squad, and you should forget you are talking to a bot. Capy's design is a ship's captain who writes long memos inside an issue tracker. That is a good tool for a senior engineer, but it is not a colleague. Alan already has the engine: home thread, child-session tree, `ask_person` with a recommended option, `finish_delegation`, mailbox, routines, pause and stop-all (Audit §0-§10). What Alan lacks is Devin's surface: one face per teammate, a "Needs you" contract, proof inside the chat, and an employee file. Most of what I propose is UI on top of tables Alan already has.

---

## 1. Core metaphor and mental model

**Devin's pattern.** Devin is an org chart. The human is the owner. Bots are long-lived teammates with a job. Each bot runs short-lived sessions that do the actual work. Some bots manage other bots. You talk to the one who owns the outcome, and the details sit one click deeper.

**Why it wins.** People already know how to manage. You don't micromanage the workers, and you have one named person to blame or praise. Capy's "Captain → Crew → Threads → Subagents" gives you four nouns plus issue codes (SUP-37, HOME-34, ALAN-3). Devin gives you two: a teammate, and its sessions.

**Mapping to Alan.** The structure is already identical. A Teammate is a manager that never implements. Work happens in child sessions it spawns, with depth ≤3 (Audit §0, §4). Alan even uses the word Sessions for both plain and teammate work. The "kind" filter already separates automation, teammate and task sessions (Audit §4).

**What I'd ship.**
- One rule everywhere: **a teammate is a person; a session is a desk.** The sessions a teammate starts are labelled "Ana's sessions," never "helpers" or "pieces of work" (the current UI vocabulary, Audit §15). Devin's own weakness is using three names for the worker. Alan should pick one word, Session, and use it everywhere.
- Sidebar order: **Teammates** first (avatar rows, expandable trees, which already ship in `SidebarTeammates.tsx`), then **Sessions**. Both stay in one sidebar. A teammate's session in the global Sessions list carries a 14px teammate avatar badge, so the same object looks the same everywhere.
- Lead/squad is a role a teammate *earns*, not a separate product. Any teammate becomes a "Lead" when you grant it other teammates (§7).
- Fix the naming collision now. Docs currently use "teammates" for humans (Audit §15). In the UI, humans are "people" or "members." "Teammate" means the AI colleague and nothing else.

## 2. Identity: avatar, name, colour, voice, intro, pronouns

**Devin's pattern.** Devin has a family of robot faces in many shapes and colours, readable at 24px and 120px. In a bot's chat, *your* bubbles take on that bot's colour. The intro is three short bubbles: "Hi, I'm X." / what I can take off your plate / one question. Quick-reply chips show "✓ Picked" once used.

**Why it wins.** A face, a name and "Hi, I'm…" switch on social cognition, so delegating feels like trusting a colleague. Colour carry-over means you always know whose desk you're at. Capy's capybaras are cute, but they belong to Capy's brand. Devin's robot family is almost exactly Alan's mascot.

**Mapping.** Alan ships 8 paper-cut portraits on 4 tile colours and "Change face" (Audit §1). It has no accent colour in the data model, and no colour carries over to sessions or chips (Audit §1, MISSING). The first-message intro and one-question-per-turn onboarding already ship in the prompt (Audit §2).

**What I'd ship.**
- **Teammate avatars are the Alan capsule robot.** Keep the three capsules and the screen face. Vary capsule proportions, antenna and accessory, plus 10 named colours. Then the screen face does something Devin's faces can't: it shows **presence as expression**, driven by the presence states that already exist (Audit §5).
  - Working: the code lines scroll, and the eyes look down.
  - All quiet: a slow blink.
  - Needs you: eyes up, cheeks glow, "?" on line 2.
  - Paused: "zz", eyes closed.
  - Stuck: a flat line.
  This replaces the generic `SessionStateMark` in teammate contexts.
- Add `accent_color` to `teammates`. Apply it to user bubbles in the home thread, the sidebar tree rail, the breadcrumb root chip (`TeammateWorkTrail`) and session badges.
- Add **pronouns** (she/he/they/it, chosen at creation, default "they") and a **one-line role** that the human can edit. Today the role is derived from the brief and can't be edited (Audit §1). The teammate refers to itself in the first person and never as "the agent."
- The intro is fixed at three bubbles plus chips: "Hi, I'm Ana." / "I can keep your release train moving: triage the night's CI failures, chase reviewers, and cut the release notes." / "What should I take off your plate first?" Chips: `Put Ana to work` · `Show me what you can do` · `Set some ground rules`.

## 3. Creating a teammate

**Devin's pattern.** A goal-first modal: "What's your goal? Give a Bot an outcome to own. It plans the work, starts sessions and keeps going until it's done." A live preview card sits on the left, and a searchable template list on the right. Each template is "<Job>: <what it delivers>" with a **cadence** and a **proof promise** built in ("Once a week it tries a fix for the worst one and opens a small pull request with the speed before and after"). A bot can also create another bot from chat.

**Why it wins.** You hire for an outcome, not a prompt. Cadence plus a proof promise sets expectations before the first message, which is what you do in a real job description.

**Mapping.** `NewTeammateDialog` is already goal-first: the job field comes first and is autofocused (Audit §2). There are 4 hard-coded chips and no gallery. The UI forces cloud.

**What I'd ship.**
- A two-pane modal. On the left, a live card: robot avatar (re-roll), name, pronouns, role line. It updates as you type. On the right, "What should Ana own?" plus a template list grouped Engineering / Quality / Release / Data / Ops.
- 12 launch templates written in Devin's format. Example: "**PR Shepherd**: *Your open PRs, merged or closed.* Every morning it checks every open PR, rebases the stale ones and nudges reviewers. It brings you only the ones that need a decision."
- Acceptance: a working teammate in ≤3 clicks, ending in the three-bubble intro.
- (Promote-from-session is in my concessions below.)

## 4. The conversation: message anatomy, density, proof of work

**Devin's pattern.** Short stacked bubbles. The avatar appears on the last bubble only. Typed elements: status label (● Needs you / ● Addressed), entity chips (session, PR, inbox item), image proof grid, check chips ("Walkthrough · 5 passed"), artifact cards with Quote / Copy / Download, warning callouts, interactive cards, and collapsed "Worked for 2h 56m +64 −3". Old messages get edited when the facts change ("ready to merge" gets struck through once merged).

**Why it wins.** Receipts build trust. "Done" gets believed. "Done, 4 screenshots, 5/5 passed, PR #2506" gets *trusted*. Capy's no-bubble memos signal rigour, but they make you read a status report to find out whether you're needed. The teardown itself recommends "short bubble summary + expand full report" (Capy §13).

**Mapping.** Alan has `StartedWorkCard`, `AgentMessageCard`, `TeammateAskCard`, `WorkingEnvelope` and `TurnArtifacts` (Audit §3). The big gap: **proof lives in child sessions and is never lifted into the teammate thread** (Audit §3, §14, MISSING). The teammate's messages are plain markdown.

**What I'd ship.**
- A `ProofStrip` under any teammate message that references a finished session. It shows up to 3 screenshot thumbnails, check chips (from `create_test_report`), a diff chip (`+94 −2`), PR chips with state, and "Worked for 33m". The data comes from the child's artifacts plus `finish_delegation.evidence[]`. This is the single highest-leverage change.
- A unified `EntityChip` for Session (teammate-colour dot), PR, Task (AIE-1234), Artifact and Teammate, each with a hover card.
- `StatusLabel` and an "I'd…" recommendation as structured fields, not prose.
- Message editing by the teammate, with an "Edited" toggle, so stale claims get corrected in place.
- Density rule: a teammate message is at most 3 bubbles. Anything longer folds under "Full report."

## 5. Needs-you and the attention contract

**Devin's pattern.** A typed inbox (Decisions, Pull requests) that opens as a focused overlay: "Needs you 1/1", ↑/↓, the bot's recommendation, Dismiss ▾ (snooze: 1 hour / Tomorrow 9 AM / Next Monday / custom / indefinitely), Done, and an Auto-advance toggle. The composer switches to "Replying to …". Rewards: "Nothing waiting on you", "28 resolved today" with items struck through.

**Why it wins.** The contract is "if it isn't in Needs you, you don't need to worry." That kills the urge to babysit. Capy spreads "needs you" across an issue state, the pane, the Issues page and blue sidebar previews, with no single triage flow. Its own teardown lists this as a pitfall.

**Mapping.** The `teammate_asks` loop works end to end. The audit's verdict on the "503 = broken" claim is *false* (Audit §5). Asks already carry `options`, `recommended` and `why`. The cross-teammate API `GET /teams/:teamId/teammate-asks` exists but only feeds sidebar badges. Snooze, dismiss, counters, the global inbox and push are all MISSING.

**What I'd ship.**
- A top-level **Needs you** entry in the sidebar above Teammates, showing a count. It opens the overlay described above. Items are grouped as Decisions (asks), Reviews (PRs ready) and Blocked sessions (`needs_input`). Each row has a teammate avatar, the question, its age, and the recommended option as the primary button.
- Add `snoozed_until`, wire `dismissed` (the enum already exists), add `resolved_today`.
- Empty state: the robot with a smile and the line "Nothing waiting on you. 12 resolved today."
- Make every ask show up in Alan's Inbox, and later in Slack (§11).

## 6. Work units: sessions, tasks, breadcrumbs, switching

**Devin's pattern.** Sessions sit under each bot, grouped by categories the bot defines, with a status line ("1 hour ago · PR 1", "In review", "Exceeded limit"). A breadcrumb shows "Product Engineer › Verify alan runs end to end." A tabs panel opens on demand with Computer, Changes, Progress, Files, Terminal and Side chat. Work steps are collapsed by default.

**Why it wins.** You can check, but you don't have to. Managers want the level of detail they choose, not a bigger tracker.

**Mapping.** This is where Alan is strongest. The sidebar tree, Needs you / Working / Done groups, the breadcrumb `TeammateWorkTrail`, tabs, and the live browser and diffs all SHIP (Audit §4, §14). What's missing is switching: "No in-chat switcher, no 'hand this chat to a teammate'" (Audit §4).

**What I'd ship.**
- **Hand to a teammate**: a button in any plain session header. It opens a teammate picker and posts a Handoff card into the teammate's thread, with the session context attached. The session then moves under that teammate's tree, with no copying.
- **Take over**: in any teammate-owned session, "Talk to this session directly." The human can always drop to the desk level, as in Devin.
- Status lines on session rows in the teammate's colour. The breadcrumb's root chip shows the teammate's face.
- I concede Capy's issue ↔ session ↔ PR linkage as the *data* backbone. But in Alan that is the existing Task object (AIE-1234), surfaced as a chip, not a new nav.

## 7. Teammate-to-teammate collaboration and hierarchy

**Devin's pattern.** You explicitly grant a bot access to other bots (a settings checklist, or an in-chat "Share your Bots with manager" card). The manager opens with a handshake: who I am, my authority, what to keep doing, and when to report ("reply when it lands, blocks, or needs an owner decision"). In the subordinate's chat, manager messages appear as faded one-line chips. Broadcasts carry attribution ("From the Walker, at Avyaan's request") and a reply policy ("No reply needed unless something fails"). The key trust beat: the subordinate **refuses relayed approval**: "Your manager Bot said you approved it, but I need that from you directly."

**Why it wins.** It is the only one of the two products where you *lead a team*. Capy's captains never message each other (Capy §6, "Gap").

**Mapping.** The mailbox, request/reply/inform, loop guards and the rule that agent messages never count as approval all SHIP (Audit §6). Teammate-over-teammate hierarchy, grant UI, broadcasts and provenance UI are PARTIAL or MISSING.

**What I'd ship.**
- A `can_lead` link table and a "Your teammates" checklist in the employee file. Granting it turns the teammate into a **Lead**, and its avatar gets a small badge.
- A **Handoff card** in both chats: From → To · Goal · Done when · Report back when · Budget. It has a live status of Accepted / Working / Blocked / Delivered. This replaces the prose handshake. It is the planned `handoff` message kind (Audit §16).
- `BotThreadChip`: lead ↔ teammate traffic collapses to "Ana → Raj: hold the build until approved · 3 replies."
- One **Broadcast receipt** instead of six rows: "Sent to 6 teammates ✓✓✓✓✓✓."
- A provenance badge on every approval: "You, on card" / "You, in chat" / "Relayed by Ana," which is not accepted for merge, spend, deploy or external messages.
- **Team Map** (Devin's missing view): an org chart with live robot faces.

## 8. Memory, rules and growth

**Devin's pattern.** Memory is a browsable list of files with last-updated times. "Updated Bot memory: Added repo gotchas" appears *in the timeline*. The bot offers to turn a correction into a habit: "Should I do this for every fix from now on?"

**Why it wins.** You can see growth happening. The investment paying off is what keeps people using a junior colleague.

**Mapping.** The brief is shipped but only the agent can write it, and it's read-only in the UI (Audit §7). There are no teammate memory files. Standing rules exist only as text in the brief.

**What I'd ship.**
- A `MemoryReceipt` row in the chat: "🧠 Ana learned: staging needs `DOGFOOD_PAT`" · Undo · View.
- A **Notebook** tab with Brief (human-editable, with the agent's changes shown as a diff), Standing rules (a list with a toggle for each) and Lessons.
- A "Make this a rule?" chip after any correction.

## 9. Reporting and outcomes

**Devin's pattern.** Reports are outcome-first with numbers ("4 of 45 PRs can merge now, 9 are close"). They own mistakes ("Mostly my fault…"), flag what wasn't tested and say what happens next. Analytics count outcomes: "21 PRs merged," "Needs you resolved: 26."

**Mapping.** `finish_delegation` already returns status, summary and evidence (Audit §8). There is no cost, needs or lesson field, and ordinary children have no report at all.

**What I'd ship.** A Devin-voiced summary bubble on top, with Capy's five fields folded underneath (see concessions). The **Standup digest**: when you open the app, "Since you left: 7 done, 2 blocked, 3 need you," with one row per teammate showing their face.

## 10. Cost, limits and trust/safety

**Devin's pattern.** A per-bot spend cap ("Stops X when it and everything it starts reach this much"), "$2.09 used · resets Dec 18," a security profile, archive with reassuring copy, and a stop-all that ends with a summary.

**Mapping.** Pause, Stop everything and the count caps SHIP (Audit §10, §4). Per-teammate spend is MISSING. Budgets and autonomy levels are PLANNED (Audit §9, §16).

**What I'd ship.**
- A fuel gauge on each teammate's avatar, a warning at 80%, and "pause at cap and ask" (one Needs-you item) instead of Devin's hard stop.
- A **Trust level** per action type: Ask me first / Act, then tell me / Act quietly. Promotion is suggested from the track record ("12 merges approved unchanged. Let Ana merge on green?").
- A team-wide E-stop.

## 11. Channels and presence

**Devin's pattern.** Slack DM and @mention, iMessage via QR code, voice prompt, voice call, and ghost-text suggested replies. The settings page shows a mock thread ("anything waiting on me?" → "One thing…" → "merge it" → "Merged.").

**Why it wins.** You can text an intern. Capy only has push and a Slack link.

**Mapping.** Slack and Teams already exist for plain sessions. Teammates, mobile and PWA are all MISSING (Audit §11).

**What I'd ship, in order:** (1) asks delivered as Slack DMs with buttons, answered in Slack and attributed "You, in Slack"; (2) a PWA route that shows only Needs you plus teammate chat; (3) ghost-text replies in the composer; (4) a voice note. iMessage and voice calls come later.

## 12. Settings: the employee file

**Devin's pattern.** A modal with Access / Tools / Behavior. General shows a large avatar, rename, a reputation link ("21 PRs merged ›"), channel rows, Instructions and a Danger zone ("Archive: Stop X from responding. You can unarchive it later.").

**Mapping.** There is no settings page today, only the overview plus a "…" menu (Audit §12). Routines, Rename, Change face and Delete ship.

**What I'd ship.** A **Profile** page for each teammate:
- Header: face, name, pronouns, role, colour, and a reputation line ("34 sessions done · 21 PRs merged · 26 asks resolved").
- Tabs:
  - **Job**: goal, instructions, trust levels.
  - **Notebook**: memory.
  - **Routines**: humans can now create them.
  - **Team**: leads and reports.
  - **Access**: who can use it.
  - **Channels**.
  - **Budget**.
  - **Danger zone**: Pause / Archive / Delete.

---

## My 10 must-have Devin patterns, ranked

1. **Needs-you inbox overlay** with snooze, Done, auto-advance and "Nothing waiting on you." The API already exists.
2. **Proof lifted into the teammate thread**: screenshots, checks, diffs and PR chips inline.
3. **Capsule-robot identity** with presence shown as screen-face expressions, accent colour carried into bubbles and session badges, pronouns, and an editable role.
4. **Three-bubble intro plus quick-reply chips**, and the intern voice: ack, an "I'd…" recommendation, and the cheapest way to reply.
5. **Goal-first creation with job-description templates** (cadence plus proof promise).
6. **First-hand approval with a visible provenance badge.**
7. **Lead teammates**: explicit grants, Handoff card, collapsed thread chips, broadcast receipt, Team Map.
8. **Visible growth**: memory receipts, "Make this a rule?", and a human-editable Notebook.
9. **Employee-file profile** with a reputation line and a Danger zone written in reassuring copy.
10. **Presence beyond the app**: Slack asks first, then the PWA, then ghost-text replies.

## 3 Capy ideas I concede are better

1. **Promote / Demote.** Any Session's ⋯ menu gets "Make this a teammate," and teammates get "Turn back into a session." It fits the founders' "switch between the two easily" better than anything Devin has, and it is the natural exit from Devin's templates for people who discover a teammate while working. Alan has neither today (Audit §2).
2. **The standard five-field report** (Outcome / Deliverable / Needs / Cost / Lesson) as the payload of every finished session. It goes under Devin's summary bubble, not instead of it. "Lesson" feeds Notebook growth (pattern 8), so the two ideas reinforce each other. It extends `finish_delegation`.
3. **Cost you can see where the work is.** That means running spend in the teammate header, cost on every report, and Steer / Interrupt / Queue keys while a teammate works. Devin hides cost in Analytics and gave no warning before its quota cliff. Capy is simply more honest here.

Where Devin is weak (noisy warning previews, broadcast clutter, a hidden org chart, approval confusion), the fixes are already in the patterns above. Adopting Devin means adopting its corrected version.
