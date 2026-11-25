# Debate 1: Opening brief for the Capy side

**Position:** Alan already *is* a Captain system underneath. A Teammate is a manager that never implements, spawns child sessions up to depth 3 with at most 8 active children (the same limits as Capy's defaults), keeps a brief, and gets results back through `finish_delegation` (audit §0, §4, §6). What's missing is the visible layer Capy built on top of the same model: promote/demote, issue-linked work, written crew rules, a standard report, and cost you can see. Devin's model is a better *chat app*. Capy's is a better *team you can audit*. Founders want the user to feel like a colleague is working for them, and that only holds up if the colleague's work can be checked without opening every session. Below I take Capy's skeleton and add the warmth Alan needs, and I say where Devin's pattern is better.

---

## 1. Core metaphor & mental model

**Capy pattern.** Captain → Crew → Threads → Subagents. Any thread can be **promoted** to a Captain and **demoted** back. A Captain is just a thread that was promoted.

**Why it wins.** Capy has one object, not two. A Session and a Teammate become two states of the same thing, so moving between them is a verb ("promote", "hand to") rather than a trip to another part of the app. That is the founders' constraint that Teammates and Sessions live side by side everywhere, solved in the data model rather than with UI glue. The "lead who runs a squad" half of the metaphor is Capy's native shape. The "intern" half is about tone (§2, §4), not structure.

**Blended metaphor I'd ship: "a junior lead".** To you it's a junior you manage: it asks, it reports, it never merges without your word. To its helpers it's a lead with written rules. One sentence for the empty state: *"A teammate is a junior who runs their own helpers. You set the goal; they bring back proof."*

**Maps onto Alan.** `conversations.teammate_id` + `home_conversation_id` already make a Teammate a session with a role attached. Promote means setting `teammate_id` and reusing the existing conversation as the home thread, which is a small backend change. The audit marks Promote as **MISSING** and Demote as **PARTIAL** (Delete only, §2). The Sessions list already has a `kind` filter that covers teammate sessions (§4).

**UI.**
- Session ⋯ menu: **"Make this a teammate…"** (shortcut `T`). It opens a single-step sheet with name, face and colour already filled in from the session title. The session keeps its history and becomes the teammate's home thread.
- Teammate ⋯ menu: **"Turn back into a session"**. Children stay linked and the brief is saved as a Document.
- Sidebar: **Teammates** above **Sessions**, as it is today (`SidebarTeammates.tsx`), with Capy's "Hybrid / Split" layout setting.

## 2. Identity

**Capy pattern.** One character family with **accessories** (helmet, glasses, captain's hat), a set of **named background colours** ("Godmode Red", "Yuzu Yellow"), emoji/custom tabs, an **alias** "for Slack", and a description. The first message is "I'm Code Quality. What role should I play for you, and what should I start on?"

**Why it wins.** A single character with accessories builds a brand, while eight unrelated faces only add variety. Capy's capybaras say "these are all Capy, each with a job." Alan has a mascot that fits this exactly: the three-capsule pixel robot. Named colours give users a word to use ("the yellow one"), which is how people talk about colleagues.

**Maps onto Alan.** Today there are 8 paper-cut portraits on 4 tile colours, seeded by hash (§1). The mascot is not used at all. There is no per-teammate colour, no alias, no editable description (the role is derived from the brief).

**UI.**
- **Face = Alan robot + accessory + screen expression.** Accessories match the role: headset (Support), magnifier (PR Reviewer), hard hat (Release), clipboard (Bug Triage), captain's cap (any teammate leading other teammates). The **screen face shows live presence**:
  - Working: two status-code lines scroll, cyan eyes look down.
  - Needs you: eyes look up, one pink cheek, a `?` blinks on line 2.
  - All quiet: eyes closed, the lines go flat.
  - Paused: `zz`.
  - Stuck: `x x` eyes, amber line.
  The live state is shown in the avatar itself, at 24px and at 120px.
- **Colour:** 10 named tones mapped to the categorical palette (Cyan Capsule, Pixel Pink, Teal Terminal, Gold Commit…). The colour carries into the teammate's tab, its helper rows in the tree, and the StartedWork card rail.
- **Profile fields:** Name, **@handle** (for Slack and @mentions), **"Pronouns: they / he / she / it"**, a **one-line role** the human can edit (replacing the derived role), and **Working style** (Concise / Thorough / Chatty).
- **Intro copy:** *"Hi, I'm Juno. I'll look after releases for you. I run my own helpers and come back with proof, never a merge without your word. What should I pick up first?"* plus 2-3 chips.

## 3. Creating a teammate

**Capy pattern.** Two routes: **+** for a blank Captain, and **Promote** from any thread. There is no template gallery. The role is set in the first chat and the Captain writes its own charter to NOTES.md.

**Why it wins.** Promote matches how people find out they need a teammate: halfway through a session that's going well ("I want this one to keep doing this"). Its activation cost is close to zero because the context already exists. Templates help people who don't know what they want. Promote helps the people who will actually keep a teammate.

**Maps onto Alan.** `NewTeammateDialog.tsx` already asks for the job first, offers 4 starter chips, and runs onboarding in the first message (§2). Execution target is hard-coded to cloud.

**UI.** Keep the goal-first dialog (Devin's goal-first approach is right here and costs nothing, since Alan already has it). Add:
- A **"From a session"** tab in the dialog that lists the last 10 sessions: "Juno will pick up where this session left off."
- After the third session on the same theme, a quiet nudge in the session header: *"You've asked for release notes 3 times this week. Make a teammate for it?"*
- After onboarding, the teammate writes **NOTES.md** and **CREW.md** (§8) and posts a receipt for each: "Wrote my notes · Wrote crew rules (+24)".

## 4. The conversation

**Capy pattern.** The agent writes prose with no bubbles and the human's messages are small pills. Crew activity collapses into one-line dividers ("HOME-35 finished · worked for 10m 59s"). Entity chips with status icons. "Worked for 6m 19s, 2 failed ⓧ" expands into timed steps. Action cards (build, billing).

**Why it wins.** A manager reads status memos, not a stream of chat bubbles. Numbers ("30,008ms → 504ms") signal competence, and dividers keep twenty helper events from crowding out one human sentence.

**Honest concession.** Pure Capy produces walls of text. The fix is the one the teardown proposes: **summary first, memo folded.**

**Maps onto Alan.** Alan's design system already uses the Capy layout: agent reply = no bubble, user = muted bubble. `WorkingStatus` ("Worked for {duration}"), `StartedWorkCard`, `AgentMessageCard`, `TeammateAskCard` all ship (§3). Missing: a report message type, unified PR/task chips, and proof lifted from children.

**UI.**
- **Every teammate turn starts with a 1-2 line headline in 15px semibold**, for example *"Checkout regression is fixed and PR #2449 is green. One thing needs you."* The memo body follows, folded after about 6 lines under **"Full report"**.
- **Crew dividers:** `◦ Fix EUR rounding finished · 7m 30s · PR #2449` and `◦ 3 helpers finished · 2 PRs`. Consecutive events collapse into one row.
- **One chip vocabulary** with a distinct icon and tint per type: Task `AIE-1234` (status glyph), PR `alan#2449` (open/green/merged), Session (teammate colour dot), Artifact. Each chip has a hover card. This fixes Capy's own problem with mixed IDs.
- **Duplicate system cards collapse:** "Out of credits · affects 4 helpers · [Add credits] [Use a free model]".

## 5. Needs-you / attention contract

**Capy pattern.** "Needs you" is a **state of the work item**, assigned "for Prasad". It appears in three places: the Captain's pane, the top group on the Issues page, and the sidebar preview, which turns blue and shows what the Captain wants ("Merge #2462 and confirm…").

**Why it wins.** When a question is attached to the work, answering it moves the work forward and the question can't drift away from its context. The sidebar preview is the call to action itself, so you can triage without opening anything.

**Maps onto Alan.** The ask loop works end to end (§5): `teammate_asks` with a recommended option, one-tap cards, sidebar badges, an overview section, and an aggregate API (`/teams/:teamId/teammate-asks`) that nothing in the UI uses yet. Missing: a link from asks to Tasks, dismiss/snooze, push.

**UI.**
- Add `task_id` to `teammate_asks`. An open ask sets the linked Task's status to **Needs you** and answering it restores the previous state.
- Sidebar row preview shows the ask's `short` text (60 chars, already in the schema) in the accent colour instead of the last message.
- I concede Devin's triage overlay (see the end of this brief): **Needs you** inbox across teammates, built on the existing aggregate API.

## 6. Work units

**Capy pattern.** **Issue ↔ thread ↔ PR** on every row ("SUP-25 with HOME-24 · 2 PRs"). The main pane uses browser-like **tabs** (the Captain plus any crew threads you open). The right pane is a dashboard: Needs you · In progress · Threads · Subagents · PRs · Drive.

**Why it wins.** Bots and humans coordinate through the same object. A Task is something a human already knows how to read, assign and close. Devin's sessions grouped by bot-defined categories are a private filing system nobody else can read.

**Maps onto Alan.** Alan already has Tasks (`AIE-1234`), PR link tools (`github_pr_link_task`, `…_link_session`), `start_task_session`, tabs (`useOpenInTab`), the breadcrumb (`TeammateWorkTrail`), and the Needs you / Working / Done overview (§4). The pieces exist but nothing joins them.

**UI.**
- **Rule:** each helper session the teammate spawns for real work is attached to a Task (new or existing). `spawn_session` gets an optional `taskId`, and the prompt requires it for anything that may produce a PR.
- Overview **In progress** row: `[status] Fix EUR rounding · AIE-2210 ↔ helper · PR #2449 ✓ · 12m · ! blocked`.
- Overview tabs: **Overview · Tasks · Files**.
- Clicking a helper opens it as a **tab tinted in the teammate's colour**, next to the teammate tab.

## 7. Teammate-to-teammate & hierarchy

**Capy pattern.** Captain → its own crew with **bounded briefs**: exact scope, **stop conditions** ("if a conflict touches a file another PR owns, stop and tell me"), ownership routing, waves, de-duplication across crews. Crews coordinate **through shared issues and PRs**, not chat.

**Why it wins.** Coordinating through work items is quiet and leaves a record. Chat between bots is where loops and noise come from. Alan's own loop guards (20 wakes / 5 min, no broadcasts, §6) show the team already learned this.

**Maps onto Alan.** The handoff template (Objective / Context / Constraints / Definition of done) and `finish_delegation` already ship. `message_session` to `teammate:<name>` exists.

**UI.**
- **Handoff card** rendered from the existing template: *From Juno → helper · Goal · Done when · Stop if · Report as CREW.md*. It shows a live state (Accepted / Working / Stuck / Delivered).
- Add a **Stop if** field to the template (Capy's best delegation pattern).
- For teammate-to-teammate I concede Devin's hierarchy (below), but **handoffs between two teammates move a Task's assignee**, they are not a message.

## 8. Memory, rules (CREW.md / NOTES.md) & growth

**Capy pattern.** **NOTES.md** (Charter / State / Next / open issues) is the Captain's own memory. **CREW.md** holds the rules its workers inherit ("How work lands", "Verification", "Reporting"). Both are files in a scoped Drive that the human can read **and edit**.

**Why it wins.** A colleague's standards are something you can read. "Never merge, fix the cause not the check, numbers measured not estimated" builds more trust than any amount of tone. And because the human can edit the rules, the teammate is managed rather than prompted.

**Maps onto Alan.** The brief (≤4k markdown, Goal / persona / agreements / plan) is shipped but read-only for humans (§7). Human-editable memory is **MISSING**. MEMORY.md and decisions are **PLANNED**.

**UI.**
- Split the brief into two Documents:
  - **Notes**: Charter · State · Next · Lessons. Agent-written, human-editable.
  - **Crew rules**: injected into every helper the teammate spawns.
- Overview section **How it works** gets an **Edit** button. Human edits show a diff receipt in chat: "You changed my crew rules: + never touch migrations. Got it."
- **Lessons** (from §9 reports) append to Notes. A receipt appears in the thread: `✎ Learned: a child-process timeout isn't a kill; check killSignal.`

## 9. Reporting & outcomes

**Capy pattern.** Every worker reports **Outcome / PR / Needs / Cost / Lesson**, saved as `reports/HOME-34.md` and shown as a preview card.

**Why it wins.** The report is the proof. The same five fields every time make any helper's result readable in five seconds. **Needs** forces the "nothing from you" statement. **Cost** makes the value visible. **Lesson** means every task leaves memory behind.

**Maps onto Alan.** `finish_delegation` already carries `status` + `summary` + `evidence[]` (§8). Add three fields and render them.

**UI.**
- `finish_delegation` gains `deliverable`, `needs` (`none` or text → becomes an ask), `cost` (filled in by the server, not the agent), `lesson`.
- **Report card** in the teammate thread:
  ```
  ✓ Fixed · AIE-2210 Fix EUR rounding
  Outcome   300 files, 3,685 tests pass in 20s (was hanging)
  PR        alan#2449 · 19 checks green · not merged
  Needs     Nothing from you
  Cost      $0.31 · 145 turns
  Lesson    Saved to Notes
  ```
- Saved as an Artifact (Document) under **Files › Reports**.

## 10. Cost, limits & trust/safety

**Capy pattern.** Running cost in the header, a token budget ring, cost on every report, per-thread usage. A hard crew rule: **"never push to main, never merge."** The Captain says "I don't merge without your word on each PR."

**Why it wins.** Seeing the cost removes the background worry of "what is this costing me?", and you can't trust what you can't see. The no-merge rule makes the teammate trustworthy by default, before it has any track record.

**Maps onto Alan.** Per-teammate cost is **MISSING**, caps are count-only, `daily_cost_cap_cents` is **PLANNED** (§9). Kill switch and pause ship (§10).

**UI.**
- Header: `Juno · $4.12 today ◔ 41% of $10` with a fuel ring around the avatar tile.
- At 80%: *"I've used $8 of today's $10. I'll finish AIE-2210 and pause the rest. [Raise to $20] [Keep cap]."* At the cap the teammate pauses and asks; it never stops in the middle of a task.
- Default crew rule in every template: **"Open PRs, never merge."** Unlocking merge is a per-teammate toggle, with the copy *"Juno can merge after checks pass."*

## 11. Channels & presence

**Capy pattern.** System notifications "when a thread finishes or needs you", a completion sound, push per device, Slack DM, an alias for Slack, and **subscribers** (other people see the Captain in their sidebar and get its notifications).

**Why it wins.** Subscribers make a teammate a team member rather than a personal toy, which matches the "colleague in the office" framing better than per-user bots do.

**Maps onto Alan.** Teammate channels are all **MISSING** (§11), but Slack and Teams already exist for sessions. Visibility follows the home thread, and only the owner can answer asks (§5).

**UI.** Teammate profile **Subscribers** list ("Subscribers see Juno in their sidebar and can answer Juno's questions"). Slack: `@juno` maps to the home thread. OS notification + soft chime on *finished* and *needs you* only. I concede that Devin's reach (iMessage, voice) goes further. For v1 I'd ship Slack plus desktop.

## 12. Settings / controls

**Capy pattern.** Mid-run **Enter = Steer, ⌘Enter = Interrupt, ⌥Enter = Queue**, with a "2 queued" count. **Layered instructions** (Org / Project / You / You-in-project / per Captain) with a token-cost readout. Subagent concurrency and depth, with a You/Org override.

**Why it wins.** You redirect an intern without making them drop everything, and those three keys are exactly that manager's vocabulary. The layered instructions plus token readout make "why did it do that?" answerable.

**Maps onto Alan.** Mid-run steer and queue ship generically (§10). Depth and concurrency limits ship as constants. There is no settings page, only a ⋯ menu (§12).

**UI.**
- A **Teammate profile** sheet with these sections:
  - Identity
  - Instructions (shows the inherited Org/Team layers above, read-only, plus "~3.2k tokens loaded each turn")
  - Crew rules
  - Routines (humans can now add one)
  - Budget
  - Subscribers
  - Model
  - Danger zone (Pause · Turn back into a session · Delete)
- Composer hint while working: `↵ steer · ⌘↵ interrupt · ⌥↵ queue`.

---

## My 10 must-have Capy patterns, ranked

1. **Promote a session to a teammate / turn it back.** This is the founders' "side by side, switch easily" requirement, met in the data model.
2. **Five-field report (Outcome / Deliverable / Needs / Cost / Lesson)** as an extension of `finish_delegation`, rendered as a card and saved as a file.
3. **Task ↔ helper ↔ PR linkage** on every work row. Tasks are the shared language for teammates and humans.
4. **Human-editable Crew rules + Notes** replacing the read-only brief.
5. **"Never merge without your word"** as a default crew rule, with merge as an opt-in per teammate.
6. **Visible cost**: header spend, budget ring, cost per report, pause-and-ask at the cap.
7. **Summary-first memo with collapsed crew dividers** (Capy layout, which Alan already uses, plus a headline).
8. **Needs you as a Task state** + accent sidebar preview that shows the ask itself.
9. **Steer / Interrupt / Queue keys** with a queued count.
10. **One character family with accessories + named colours**, i.e. the Alan robot with role accessories and a live screen-face expression.

## 3 Devin ideas I concede are better

1. **The Needs-you triage overlay.** Snooze presets, Done/Dismiss, ↑↓ with auto-advance, a "Replying to…" composer, and "Nothing waiting on you · 12 resolved today." Capy spreads needs-you across three surfaces with no single triage flow. Build Devin's overlay **on top of** Capy's work-item state.
2. **Inline proof of work.** Screenshot grids, walkthrough chips ("5 passed"), and the live computer view, lifted from helper sessions into the teammate thread. Capy's numbers persuade, but Devin's screenshots persuade in under a second. Alan has the parts (`TurnMedia`, artifacts, browser panel) but doesn't roll them up (§14).
3. **Teammate-over-teammate hierarchy with access grants and approval provenance.** Capy has no lead-to-lead channel. Devin's "I need that from you directly" refusal and explicit grants are the right trust model for crews of teammates. Combine them with Capy's rule that handoffs move a Task's assignee rather than starting a conversation.
