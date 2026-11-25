# Debate 3: The verdict

Judge's ruling for the next version of Alan Teammates. Inputs: the audit, the design-system audit, both openings and both rebuttals, and the two teardowns. Where the advocates agreed (capsule robot with a screen face, Promote/Demote, a five-field report, inline proof, a Needs-you overlay, first-hand approval), I accept it and don't argue it again. This document covers what to ship, what to cut, and the one idea neither side had.

---

## A. Thesis

An Alan Teammate should feel like **a junior you hired off the back of good work**. You watched it do one job well in a Session, you gave it a badge, and now it has a desk, a face, a job, ground rules you wrote, and a track record you can check. It talks in two lines and a link. It brings proof without being asked. It asks you one clear question with its own recommendation. It never claims an approval it didn't get from you. Devin's teammate is a person you hire from a catalogue, and Capy's is a thread with a captain's hat on. **Alan's big idea is "one character, two states": every Session is already Alan, and a Teammate is Alan with a badge.** A plain session shows the bare screen: the existing 3×3 `SessionStateMark` grid, i.e. the pixels of the face. A teammate is that same screen set into a capsule body, with a colour, an outfit and a name. Promoting a session is literally *issuing a badge*: the same pixels grow a body. The badge (employee ID) then becomes the single object that holds identity, job, clearances (trust), budget and reputation. That gives the founders their "side by side, switch both ways" through character continuity rather than UI glue, and neither competitor can copy it, because neither has a mascot whose face is a status display.

---

## B. Mental model

```
                          YOU (manager)
                 ┌───────────┴─────────────────────────┐
           Needs you (one inbox: the contract)    Standup digest
                 │ answers / approvals (first-hand only)
   ┌─────────────┼───────────────────────────────┐
   │       TEAMMATES (badged Alan)               │      SESSIONS (bare Alan)
   │                                             │
   │  Juno ★Lead ── squad ──► Raj, Mo            │      "Fix flaky test"   ◄── you work here directly
   │   │  (Handoff card = assignment,            │      "Draft release notes"
   │   │   moves Task assignee if one exists)    │            │
   │   ▼                                         │            │ Make this a teammate (badge issued)
   │  Juno's sessions  ◄──── Hand to Juno ───────┼────────────┘
   │   │  (same Session object, face badge)      │
   │   │  Talk to this session directly ─────────┼──► you can always drop to the desk
   │   ▼                                         │
   │  Report card (headline + proof + 5 fields)  │
   └─────────────┬───────────────────────────────┘
                 ▼
      Tasks (AIE-1234, optional link) · PRs · Artifacts · Notebook lessons
```

**Navigation (sidebar, top to bottom):** `Needs you (3)` → `Teammates` (face rows, expand to "Juno's sessions"; a Lead's row nests its squad) → `Sessions` (sessions you started). The global **Sessions page** and **⌘K** list both kinds mixed: teammate-owned sessions carry a 14px face badge, plain ones the bare screen mark. The same session renders identically wherever you reach it from; only the breadcrumb root changes ("Juno / Fix EUR rounding").

---

## C. Decision table

| # | Area | Winner | Exact pattern to ship | Why (psychology + UX) | Built vs new | Pri |
|---|---|---|---|---|---|---|
| 1 | Metaphor | **New-for-Alan** | "One character, two states." A Session is bare Alan, a Teammate is badged Alan. Intern by default; **Lead** is a role earned by granting other teammates. One noun for work: **Session**. | Familiar managing schema (Devin) without a second ontology. Character continuity makes Promote feel like a promotion, not a migration. | Built: teammate table, child tree, `kind` filter. New: vocabulary cleanup, Lead grant. | P0 |
| 2 | Identity | **Hybrid** | Capsule robot. The head screen shows 2 status lines + expression, which *is* presence (replaces `SessionStateMark` for teammates). Per-teammate named colour, job outfit (hard hat, magnifier, headset; captain's cap = Lead), pronouns, editable one-line role, @handle. Employee **Badge** card on hover and on the profile. | A face plus "Hi, I'm Juno" switches on social cognition. A face that tells you its state removes the need to check. Named colours give people a word ("ask the yellow one"). | Built: avatar slot, Change face, 4 tile tones, presence states. New: mascot art, `accent_color`, pronouns, role, handle, badge. Retire paper portraits. | P0 |
| 3 | Creation | **Hybrid** | Two doors, one sheet. (a) **Make this a teammate** from any session (⋯ menu + header nudge after 3 same-theme sessions). (b) **New teammate**: goal-first, with job-description templates that carry a cadence and a proof promise. Both end on a live Badge preview and "Issue badge". | You hire for an outcome. Promote catches people at peak satisfaction ("I want this one to keep doing this"). | Built: goal-first dialog, 4 chips, onboarding prompt. New: promote API (set `teammate_id`, reuse conversation as home thread), template gallery, badge preview. | P0 |
| 4 | Conversation | **Capy renderer + Devin voice** | One chat renderer. Agent prose stays un-bubbled. In the home thread: name + face gutter per message group, a 1-2 line **headline** in 15px semibold, the body folded after ~6 lines under "Full report", quick-reply chips, user bubbles tinted at 8% teammate colour. Crew events collapse into one divider. Unified EntityChip (Session · PR · Task · Artifact · Teammate). Append-only; chips update live. | Promote must not change how Alan "writes". The colleague cue comes from face, name, voice and brevity, not from bubble chrome. | Built: SessionChat, StartedWorkCard, AgentMessageCard, ask card, WorkingEnvelope. New: headline/fold, gutter, tint, EntityChip. | P0 |
| 5 | Needs-you | **Devin** | Top-level **Needs you** inbox overlay: Decisions · Reviews · Blocked; recommendation as the primary button; ↑↓, auto-advance, Snooze (1h / Tomorrow 9:00 / Monday / Pick), Dismiss, "Replying to…". The ask is the source of truth; the Task state *mirrors* it when `task_id` exists. Empty state: "Nothing waiting on you · 12 resolved today." | An attention contract kills babysitting: "if it isn't here, you don't need to worry". Many asks have no task. | Built: full ask loop, recommended option, aggregate API. New: overlay, `snoozed_until`, wired `dismissed`, counters, Inbox notification. | P0 |
| 6 | Work units & switching | **Hybrid** | Session is the unit; Task link only when one exists, plus a "Track as task" action. Switching verbs: **Make this a teammate · Hand to {name} · Talk to this session directly · Turn back into a session**, and `@Juno take this` in any composer. Work Row everywhere: `face · title · AIE-2210 · PR #2449 ✓ · 12m`. | Switching is a verb from wherever you are, never a trip to another section. You can always drop to the desk. | Built: tree, breadcrumb, tabs, kind filter, PR-link tools. New: Hand to, Demote, @-handoff, Work Row. | P0 |
| 7 | Teammate ↔ teammate | **Hybrid (assignment, not chat)** | Lead grants on the badge ("Juno leads Raj, Mo"). Delegation = **Handoff card** in both threads (Goal · Done when · Stop if · Report back · Budget) with live state; it moves the Task assignee if a Task exists. Follow-up mailbox traffic collapses into a chip on that card ("2 replies"). Provenance badge on every approval; relayed approvals are refused for merge, spend, deploy and external messages. | You feel leverage as a lead, and the record shows who owns what. Chat between bots is noise; cards are a ledger. | Built: mailbox, kinds, loop guards, "agent messages never approve", handoff template. New: `can_lead`, card UI, `handoff` kind, provenance UI. | P0 (card), P1 (grants UI) |
| 8 | Memory & rules | **Hybrid** | Split the brief into three human-editable docs: **Job** (you own it), **Ground rules** (you own it; inherited by every session the teammate starts), **Notebook** (the teammate writes it, you can edit; Lessons land here). Memory receipt in chat with Undo. "Make this a ground rule?" chip after a correction. | Readable standards build trust; visible growth rewards the investment. Rules that hold three levels down are what make it *managed*, not prompted. | Built: brief, `update_teammate_brief`, prompt injection. New: split, human edit, inheritance into child prompts, receipts. | P0 |
| 9 | Reporting | **New-for-Alan** | **Report card**: a one-line headline in the teammate's voice, a ProofStrip (≤3 screenshots, check chips, diff `+94 −2`, PR state, "Worked for 33m"), then five folded fields: Outcome · Deliverable · Needs · Cost · Lesson. Cost filled in by the server. Needs ≠ none ⇒ creates an ask. Plus the **Standup digest** on open. | "Done, 5/5 passed, PR #2449" is trusted; "done" is merely believed. Fixed fields make any result readable in 5 seconds. | Built: `finish_delegation` (status, summary, evidence), artifacts, TurnMedia. New: 3 fields, proof roll-up, card, digest. | P0 |
| 10 | Cost / limits / trust | **New-for-Alan** | No dollars in the header. Budget ring on the badge and overview ("$4.12 of $10 today", shown on hover); cost on every report. At 80% → one Needs-you item: "finish current, pause the rest?" **Clearances** on the badge: default "Opens PRs, never merges; asks before spend". Clearances are earned from the track record, written as dated lines, revocable. Two levels only: *Ask me first* / *Act, then tell me*. Team E-stop. | Seeing the cost removes worry; a taxi meter on a face reminds you it's a machine. Written clearances make autonomy legible and revocable. | Built: count caps, Pause, Stop everything, per-turn cost. New: spend roll-up, cap, ring, clearances, E-stop. | P0 (ring + clearances UI), P1 (enforcement) |
| 11 | Channels | **Devin (sequenced)** | P1: asks as Slack DMs with buttons, attributed "You, in Slack"; desktop notification only on *finished* and *needs you*; **Subscribers** (other people see the teammate and can answer its asks). P2: PWA showing Needs you + chat. Later: voice. | An intern you can text fits into your day. Subscribers make it an office colleague rather than a personal toy. | Built: Slack/Teams for sessions. New: teammate routing, subscribers. | P1 (prototype shows the Channels tab only) |
| 12 | Settings / employee file | **Devin + Badge** | **Profile** = the badge at top (face, name, pronouns, role, colour, reputation line "34 sessions · 21 PRs merged · 26 asks resolved", clearances), tabs **Job · Ground rules · Notebook · Routines · Squad · Budget · People & channels · Advanced** (model, execution target, inherited instruction layers with a token readout), and an **Off-boarding** section (Pause, Turn back into a session, Delete) in reassuring copy. | An employee file is how you manage a person. A reputation line is the reward loop. | Built: Rename, Change face, Pause, Stop, Delete, Routines. New: everything else on the page; humans can create routines. | P0 |

---

## D. Rulings on the contested points

**1. Chat style. One renderer, no agent bubbles, anywhere.** Capy wins the renderer, Devin wins the voice. Devin's "two rooms" argument is real (you need a cue that a person lives here), but bubbles are the wrong cue. They fork the renderer, break Alan's design system, and make Promote visibly change how the same Alan writes. The cue is: face + name gutter, coloured header, user bubbles tinted in the teammate's colour, a headline-first rhythm, and a two-line maximum before the fold. Plain sessions stay exactly as they are.

**2. Needs-you: inbox is the contract, Task is the mirror.** Devin is right. Capy's "same lifecycle" concern is solved by mirroring: snoozing an ask with a `task_id` shows "Snoozed until Mon 9:00" on the Task, and answering it restores the Task's state. An ask without a task still has a home. One source of truth: `teammate_asks`.

**3. Cost: no dollar figure in the header.** It sits on the badge ring (hover reveals dollars), in the overview's Budget row, on every report card, and in the digest's per-teammate line. The 80% moment is an ask, not a toast. Honest, but not a taxi meter.

**4. Bot-to-bot: task-assignment handoffs, not chat.** Bot-to-bot traffic is only ever shown as a structured Handoff card or a collapsed chip. No team room and no broadcasts in v1; Alan's mailbox already forbids broadcasts, which is good. Mailbox messages (hold, course-correct) still exist, but they render as one-line notices under the handoff they belong to. Relayed approval is visibly refused.

**5. "Act quietly": rejected.** Two levels: *Ask me first* and *Act, then tell me*. "Tell me" can be routed to the digest instead of a ping. That is the only quiet allowed: quiet in notification, never quiet in record. Every grant is a dated, revocable line on the badge.

**6. Terminology (binding):**
- **Session**: the unit of work, everywhere. "Juno's sessions". Retire "helper", "piece of work", "task run", "crew thread".
- **Teammate**: the AI colleague only. Humans are **people** in UI copy; fix the docs collision.
- **Lead**: a teammate that has been granted other teammates. Visual: captain's cap.
- **Squad**: a Lead's reports ("Juno's squad: Raj, Mo"). Used only on Lead surfaces.
- **Ground rules** (not Crew rules or CREW.md): human-owned, inherited. **Notebook** (not Notes/NOTES.md/Memory): teammate-written. **Job** (not Brief/Mandate/Charter): human-owned goal.
- **Badge**: the identity card. **Clearances**: trust grants.
- **Hand to**, **Make this a teammate**, **Turn back into a session**, **Talk to this session directly**.
- **Needs you** (the inbox), **Report** (the card), **Standup** (the digest).

---

## E. Signature moments (prototype must demonstrate)

1. **Tryout → hire.** In a plain session that just shipped release notes, a quiet header nudge says "Third release-notes session this week. Make a teammate for it?" Clicking it opens the issue-badge sheet with name, colour and outfit prefilled. The bare 3×3 screen mark animates into Juno's capsule body. *Screens: plain session → Promote sheet → Juno home thread (same history, now with a badge header).*
2. **First day.** Juno opens with three short paragraphs and chips: `Put me to work` · `Show me what you can do` · `Set ground rules`. Then a Job proposal card: "Here's how I understand my job. Edit anything." *Screens: home thread, Job card, Profile › Job.*
3. **Needs-you triage.** The sidebar shows Needs you (3). The overlay opens; you answer with the recommended button, snooze one until tomorrow, and auto-advance to the empty state "Nothing waiting on you · 3 resolved today." Juno's face goes from "?" to scrolling lines. *Screens: sidebar, overlay, empty state.*
4. **Report card with proof.** "Checkout's fixed, PR #2449 is green. Nothing needs you." Below it: 3 screenshots, `Walkthrough · 5 passed`, `+94 −2`, then the folded five fields. *Screens: home thread, expanded report, click-through to the child session.*
5. **Standup digest.** Opening the app on Monday: "Since Friday: 7 done · 2 stuck · 3 need you", with one row per teammate (face, yesterday, today, blocker). *Screens: Standup sheet over Home.*
6. **Lead hands off.** Juno (Lead) gives the "flaky e2e" work to Raj. A Handoff card appears in both threads; AIE-2210's assignee flips to Raj; the card later shows "Delivered · report ›". *Screens: Juno thread, Raj thread, Task chip hover.*
7. **"I need that from you directly."** Juno relays "Shubh said merge". Raj replies: "Juno passed on an approval, but merging needs your word. Merge #2462?" A Needs-you item appears, tagged `Relayed by Juno · not accepted`. *Screens: Raj thread, overlay with provenance badge.*
8. **Correction becomes a rule.** You say "don't touch migrations". Juno answers "Got it." with a chip `Make this a ground rule?` → a receipt "Added to ground rules · Undo". The next session Juno starts shows the inherited rule. *Screens: thread, Profile › Ground rules, child session header.*
9. **Clearance earned.** "12 PRs merged unchanged. Want me to merge on green from now on?" Granting it writes a dated line on the badge: "May merge on green · granted by Shubh, 20 Nov". *Screens: ask card, Badge, Profile › Clearances.*
10. **Switching both ways.** From a plain session: "Hand to Juno" (the session moves under her tree). From one of Juno's sessions: "Talk to this session directly" (the composer notes "Juno will see this"). From Juno: "Turn back into a session". *Screens: session header menu, teammate tree, demote confirm.*
11. **Budget at 80%.** "I've used $8 of today's $10. I'll finish AIE-2210 and pause the rest." Options: `[Raise to $20] [Keep cap]` as a Needs-you item; the badge ring turns amber. *Screens: thread, overlay, badge.*
12. **Stop everything.** The kill switch on the badge ends with a summary card: "Stopped 3 sessions. 1 PR left open, nothing merged. Resume anytime."

---

## F. Psychology principles (with copy in the teammate's voice)

1. **Ownership, not prompts.** You hand off an outcome. *"I own release notes now. You'll get a draft every Thursday by 10."*
2. **Proof beats claims.** Every "done" carries a receipt. *"Fixed. 5 of 5 checks pass, screenshots below."*
3. **Bounded autonomy with a recommendation.** It asks once, with a default. *"Two ways to fix the rounding. I'd go with B, it's a one-line change. OK?"*
4. **The attention contract.** Silence means safe. *"Nothing needs you today. I'll ping you if that changes."*
5. **Honesty and owning mistakes.** It flags what's untested and owns errors. *"That one was my fault: I didn't run the EU suite. Fixed, and I've added it to my checklist."*
6. **Visible growth.** Learning shows, and you can undo it. *"Noted: staging needs `DOGFOOD_PAT`. I'll remember."*
7. **Earned trust, written down.** Autonomy follows the track record. *"12 merges in a row went through unchanged. Want me to merge on green from now on?"*
8. **First-hand consent.** Approvals are never laundered. *"Juno passed on your OK, but merging needs it from you directly."*
9. **Small wins, counted.** Reward loops without confetti. *"Quiet week: 9 PRs merged, 14 questions answered, 0 rollbacks."*
10. **Brevity is respect.** Two lines, then the fold. *"Checkout's fixed, PR #2449 is green. Full report below if you want it."*

---

## G. Do not ship

- **Bubbles for agent messages**, or any second chat renderer. (Devin)
- **Editing old messages** to rewrite history. Use live chips and append-only notes. (Devin)
- **"Act quietly"** or any autonomy level that leaves no record. (Devin)
- **A dollar meter in the header** next to the face. (Capy)
- **Mandatory Task per session**; it floods the humans' backlog. (Capy)
- **Four nouns** (Captain/Crew/Thread/Subagent) or **"helpers"**; one noun, Session. (Capy, current Alan)
- **Raw IDs or system warnings as a teammate's preview line**: no "bot-fcecbc…", no "Warning: pull failed…". Show the human status line plus a small badge. (Devin)
- **Broadcasts and multi-bot team rooms** in v1; a broadcast becomes one receipt if ever. (Devin)
- **Repeated identical system cards**: collapse them into one with a count ("affects 4 sessions"). (Capy)
- **Bot-defined private session categories**. (Devin)
- **Walls of memo** without a headline. (Capy)
- **Hard stop at the quota cliff**; always pause and ask. (Devin)
- **Celebratory medallions, sparkles, gradients or glows**, per DESIGN.md. Delight lives in the face's expression, not in confetti.
- **Paper-cut portraits alongside the mascot**: one character family only.

---

## H. Prototype screen list (navigation order)

**Shell**
1. App shell: sidebar with Needs you (count) · Teammates (face rows, expandable; Lead row nests its squad) · Sessions; tab strip; canvas. Light and dark.
2. Home with the **Standup digest** sheet (moment 5).

**Sessions → Teammate**
3. Plain session (document layout, bare screen mark) with the Promote nudge in the header.
4. Session ⋯ menu: Make this a teammate · Hand to… (teammate picker).
5. **Issue badge** sheet: Promote variant (prefilled) and New teammate variant (goal-first + template gallery + live badge preview).
6. Badge issuance transition (screen mark → capsule body).

**Teammate**
7. Home thread, first day: intro, chips, Job proposal card.
8. Home thread, working: headline messages, crew divider, Started-work card, face gutter, tinted user bubbles, steer/queue hint in the composer.
9. Home thread: **Report card** collapsed → expanded with ProofStrip.
10. Home thread: inline ask card; correction → "Make this a ground rule?" → memory receipt with Undo.
11. Overview pane: Needs you · Working · Done (Work Rows) · Routines · Budget ring.
12. Child session reached from the tree: breadcrumb with face root chip, "Talk to this session directly", inherited ground rules visible.

**Needs you**
13. Needs-you overlay: Decisions / Reviews / Blocked, snooze menu, provenance badge ("Relayed by Juno · not accepted").
14. Needs-you empty state.

**Lead & squad**
15. Lead (Juno) thread with a Handoff card → Raj thread showing the same card from the receiving side; Task chip hover showing the assignee change.
16. Squad view in the Lead's overview: faces with live screen states.

**Employee file**
17. Profile: Badge header (reputation line, clearances, budget ring) + tabs Job · Ground rules · Notebook · Routines · Squad · Budget · People & channels (static Slack mock) · Advanced.
18. Clearance-granted state (dated line on the badge).
19. Off-boarding: Pause / Turn back into a session / Delete confirm, plus the Stop-everything summary card.

**Global**
20. Sessions page: mixed list, face badge vs bare mark, "Owner" filter.
21. ⌘K switcher: teammates and sessions mixed, with "Hand to…" actions.
22. Mascot sheet (design reference): screen-face states (working, all quiet, needs you, paused, stuck) at 24 / 40 / 120px, with outfits and named colours.
