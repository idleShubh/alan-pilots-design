# Debate 2: Capy rebuttal

The two openings agree on more than they disagree. Both pick the capsule robot with a screen face that shows presence, a summary that sits above a folded report, cost you can see, Promote/Demote, the five-field report and a Needs-you overlay. So this rebuttal skips the shared ground. It covers the places where Devin's brief, taken literally, would hurt Alan under the founders' three constraints.

## 1. Where Devin's argument is weaker for Alan

**a. "Two nouns beat four" ignores the noun Alan already has.** Devin's model is teammate plus sessions, with the sessions "grouped by categories the bot defines" (Devin §3.1). Those categories are a private filing system: no other person and no other teammate can read them. Alan already has a third noun that people understand, the **Task** (`AIE-1234`, Audit §15). It also has `start_task_session` and the `github_pr_link_task` tools. Capy's issue ↔ thread ↔ PR link is not an extra noun. It is the way a teammate's work shows up where the rest of the team already looks. The Devin brief admits this in §6 ("I concede Capy's linkage as the data backbone"), but its UI never shows it: nothing on its rows, cards or inbox carries a Task. **If a teammate's work isn't on the board, it isn't a colleague. It's a private assistant.**

**b. "At most 3 bubbles" breaks the side-by-side coherence the founders asked for.** Alan's design system already renders agent replies as **plain prose with no bubble** and user messages as muted bubbles (design system, "Chat"). That is Capy's layout. Devin's stacked bubble groups would need a second chat renderer that only teammate home threads use. Then the same person, Alan, writes in one style in a Session and another style once you promote it. Promote is a pattern both sides now endorse, and it is exactly where that break would show. The friendliness Devin wants comes from the **copy** ("Hi, I'm Ana." as a short opening paragraph, plus chips), not from bubble chrome. Keep one renderer and add a headline line and quick-reply chips to it.

**c. "Forget it's a bot" depends on behaviour more than packaging.** A face and a first-person greeting earn a few minutes of goodwill. What keeps a junior someone you trust for weeks is **standards you can read and a track record you can check**. In Capy those are "never merge without your word", "numbers measured, not estimated", and "Needs: nothing from you" on every report. Devin's memory is written by the bot, and its Instructions are a single free-text box (Devin §11). The Devin brief does make the Notebook editable, which is good. But it has no equivalent of **Crew rules that every child session inherits**. That is the one artifact that lets a manager say "this is how my junior works" and know it holds three levels down (Audit §0: depth ≤3).

**d. A top-level "Needs you" section risks separating asks from their work.** I concede the overlay. But Devin's inbox items are first-class objects with their own lifecycle, and the brief adds `snoozed_until` and `resolved_today` to `teammate_asks` without any link to the work. If you snooze an ask on Monday, the work it blocks still shows "Working" on Tuesday. Capy's rule fixes this: **needs-you is a state of the work item**, so the board, the overlay and the sidebar can't disagree.

**e. "Act quietly" works against the attention contract.** Devin's trust slider lets you set "Act quietly". Combined with lead teammates that pass decisions along, that produces a system where things happen that no human saw and that no rule records. Alan's own notes already plan `observe | propose | act_with_approval` (Audit §16), and none of those levels is a quiet mode. Autonomy should be **earned and written down**, not a slider position (see synthesis 3).

**f. Lead-over-teammates is mostly relay chatter today.** In the Devin teardown's own evidence, the manager passes on approvals that the subordinate then refuses ("I need that from you directly"), and broadcasts show up as six identical rows (Devin §13). Alan deliberately blocks broadcasts and caps wakes at 20 per 5 minutes (Audit §6). Handoff cards are good. But a handoff should **move a Task's assignee**, so the board records who owns what. A side thread between bots doesn't. A Team Map with 3-5 teammates is a nice-to-have, not a v1 feature.

**g. Editing old messages makes the record harder to audit.** Devin's teammates rewrite earlier messages when the facts change. Since there is a mailbox and an activity log, the record should only ever be added to. **Chips update live instead.** The PR chip turns from open to merged, and a report's Needs line flips to "Resolved by you, 14:02". The facts stay current and the history stays honest.

## 2. What I now concede, and the synthesis

Beyond my original three (the inbox overlay, inline proof, lead hierarchy with provenance), I concede:

4. **Goal-first templates written as job descriptions** with a **cadence and a proof promise** ("Every morning… brings you only the ones that need a decision"). They set expectations better than a blank first chat.
5. **Hand to a teammate** from any session header. It completes Promote. "Make a teammate" creates a new one from the session. "Hand to…" moves the session under an existing teammate's tree without copying it.
6. **Accent colour on the user's own bubbles** in the home thread, plus the teammate-face badge on its sessions in the global Sessions list.
7. **Employee-file profile with a reputation line** ("34 sessions done · 21 PRs merged · 26 asks resolved").
8. **Memory receipts plus "Make this a rule?"** after a correction. These are better than my silent append to Notes.
9. **Slack asks first** (answered in Slack, attributed "You, in Slack"), then the PWA.
10. **Standup digest** when you open the app.

**Synthesis: five patterns that are better than either product.**

1. **The Work Row.** One component used everywhere: overview, Tasks page, sidebar tree, hover cards. It reads `[teammate face] Task title · AIE-2210 ↔ session · PR #2449 ✓ · 12m`, with a status taken from the Task state (Needs you, Working, In review, Done). Capy's linkage carries the data, and Devin's face-first rows make it readable.
2. **The Report Card.** A Devin-voiced headline ("Fixed, and nothing needs you."), then a **ProofStrip** (screenshots, check chips, diff, PR state), then Capy's five fields folded underneath. It is rendered from `finish_delegation` with cost filled in by the server, and the Lesson becomes a memory receipt with **Undo / Make it a rule**.
3. **Trust written into Crew rules.** Raising a teammate's trust level adds a dated line to its Crew rules: *"Juno may merge on green checks: granted by Shubh, 20 Nov, after 12 unchanged approvals."* Revoking it strikes the line through. Autonomy becomes a rule you can read and that children inherit, not a hidden slider. Relayed approvals still never count as approval, and the provenance badge shows who gave each one.
4. **Ask ↔ Task, one lifecycle.** Opening an ask sets its Task to *Needs you*. Snoozing it shows on the Task ("Snoozed until Mon 9:00"). Answering it restores the previous state. Devin's overlay sits on top of this as the way you triage, so the board, the sidebar and the inbox can never disagree.
5. **Handoff = assignee change + card.** When a lead gives work to another teammate, the Task's assignee changes and a Handoff card (Goal · Done when · **Stop if** · Budget) appears in both chats. Any conversation between the two bots collapses to "Juno → Raj · 2 replies".

## 3. Final position table

| # | Area | Pick | Reason |
|---|---|---|---|
| 1 | Core metaphor & coexistence | Hybrid | Devin's "teammate is a person" framing, with Capy's Promote / Hand to / Turn back so a Session and a Teammate are one object in two states |
| 2 | Identity | New | Capsule robot with role accessories, a screen face that shows presence, named colours carried into the user's bubbles (Devin), pronouns, @handle |
| 3 | Creating | Hybrid | Devin's goal-first templates with cadence and proof promise, plus Capy's Promote from a session for people who find a teammate mid-work |
| 4 | Conversation | Hybrid | Capy's one renderer (prose with no bubble, already Alan's layout) with a headline line and quick-reply chips; Devin's ProofStrip inline |
| 5 | Needs-you | Hybrid | Devin's overlay (snooze, auto-advance, "Replying to…") on top of Capy's rule that needs-you is a Task state |
| 6 | Work units | Capy | Task ↔ session ↔ PR on every Work Row; Alan already has Tasks and PR-link tools, so teammate work shows up on the shared board |
| 7 | Teammate-to-teammate | Hybrid | Devin's grants, provenance and first-hand approval; Capy's rule that a handoff moves the Task assignee, plus Stop-if briefs |
| 8 | Memory & rules | Hybrid | Capy's human-editable Crew rules (inherited by children) and Notes; Devin's memory receipts and "Make this a rule?" |
| 9 | Reporting | New | Report Card: Devin headline + ProofStrip + Capy's five fields, with cost filled in by the server and the Lesson saved to memory |
| 10 | Cost & trust | New | Capy's visible spend, budget ring and "never merge" default; trust raised by track record and written into Crew rules; no "act quietly" |
| 11 | Channels | Devin | Slack asks first, then PWA and ghost-text replies; Capy's reach is too thin, though Capy's Subscribers come along |
| 12 | Settings | Hybrid | Devin's employee-file profile and reputation line; Capy's Steer/Interrupt/Queue keys and layered instructions with a token readout |
