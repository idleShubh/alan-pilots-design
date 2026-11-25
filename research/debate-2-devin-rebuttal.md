# Debate 2: Devin rebuttal

The Capy brief is strong, and in several places it converged on my own proposals. Both of us propose the capsule robot with a screen-face expression for presence, a needs-you overlay, proof lifted into the thread, and a lead hierarchy with provenance. The real disagreements are narrower. They are about what a teammate *is*, how it *talks*, and what the unit of work is. In each of those, Capy's choice works against one of the founders' three constraints.

## 1. Where Capy is wrong or weaker for Alan

**a. "A teammate is just a thread that was promoted" undercuts the colleague illusion.** Capy's strongest argument is that sessions and teammates are one object, so you switch with a verb. I agree with the verb (I conceded Promote in round 1). I disagree with the ontology. If the product tells you a teammate is a session with a flag, you will treat it like one. You open it, you scroll it, and it feels like a tool. A colleague has a desk and a history *beyond* any one conversation. Alan already models it that way: `teammates` is its own table, with name, avatar, brief, status and `last_active_at`, and the home thread is one of its properties (Audit §0). Promote should be the *door*. The *thing you get* is a person with a profile, a face and a track record. Capy's own teardown shows the cost: its Captain list sits in the same visual register as threads, apart from the avatar (Capy §3).

**b. "Helpers" breaks "sessions side by side."** Capy's copy says "runs their own helpers" and "3 helpers finished." The founders want plain Sessions and teammate work to be the same thing seen from two places. If a teammate's work is called a "helper," users can't recognise it as the Session they would have started themselves, and "Hand to a teammate" stops making sense. Call it a session everywhere, with the teammate's colour dot, so it is visibly the same object (Audit §15 already flags "helper / piece of work" as drift).

**c. The memo style fails "forget it's a bot."** Capy argues that "a manager reads status memos." Fair, but colleagues don't send you memos in DMs. They send two lines and a link. Capy concedes "walls of text" and adds a headline, but it keeps the *document* layout: no bubbles, no avatar per message, the agent as a full-width author. That layout is right for plain Sessions, where Alan already uses it (Capy §4 notes this). It is wrong for the teammate home thread, which should *look like a different kind of space*. Using the same layout for both erases the one visual cue that tells you "this is a person, not a workspace." Devin's whole identity system (name label, stacked bubbles, your bubbles in their colour) exists to create that cue (Devin §4, §6).

**d. Mandatory Task linkage would flood the humans' backlog.** Capy wants every PR-producing spawn tied to a Task. In Alan, Tasks (`AIE-1234`) are the humans' planning objects: cycles, epics, backlog (Audit §15). A teammate that spawns up to 30 sessions a day (Audit §4) would fill the board with agent-created tickets. Capy's own pitfall list calls its mixed IDs "hard to follow" (Capy §14). The better rule: link to a Task **when one exists** (it was assigned, or the work came from one). Otherwise the session is the unit, with a "Track as task" action.

**e. Needs-you as a Task state leaves most asks homeless.** Many real asks are not about a work item. Examples: "fund the gateway or switch model?" (Devin §7), "which repo is current?", "raise my budget?", "should this be a standing rule?" If `task_id` is the anchor, these have nowhere to live. The inbox has to be the contract, and Task state a *mirror* where a Task exists. Capy half-concedes this by adopting the overlay. I'm asking the judge to make the overlay the source of truth, not a view on top of task states.

**f. Coordinating "through work items, not chat" is already solved in Alan, the other way round.** Capy cites loop risk. But Alan already ships the mailbox with request/reply/inform, dedupe, batching, 20 wakes per 5 minutes, no echo, and "pause wins" (Audit §6). The guardrails exist. What's missing is the *visibility* of the chat, and that is Devin's thread chips and handoff card. Moving the Task assignee is a good side effect of a handoff. It can't be the whole channel, because most lead-to-teammate traffic is "hold," "course correction," or "the owner approved" (Devin §10.4), and none of those are assignee changes.

**g. A dollar counter on a colleague's face reminds you it's a machine.** "Juno · $4.12 today ◔ 41%" in the header is honest, but it is a taxi meter. You don't see your intern's hourly cost ticking beside their name. Put cost where a manager looks for it: on the report, on the budget ring (the dollar figure shows on hover), and in a warning at 80%. Don't make it the teammate's permanent subtitle.

## 2. New concessions and synthesis

Beyond my original three (Promote/Demote, the five-field report, visible cost plus Steer/Interrupt/Queue), I now concede:

4. **Human-editable Crew rules, inherited by every session the teammate starts.** This beats my "standing rules" list, because the rules visibly flow down to the workers. I'd put them in the Notebook as a "Rules" tab rather than as "CREW.md" files.
5. **"Open PRs, never merge" as the default rule**, with merge as an opt-in per teammate. It is a better starting rung for my trust ladder than "Ask me first" across all actions.
6. **Subscribers.** Other people see the teammate in their sidebar and can answer its asks. This fixes the audit's "only the owner can answer" weakness (Audit §5) and makes a teammate an office colleague rather than a personal assistant.
7. **Role accessories** on the robot (hard hat, magnifier, captain's cap for leads), plus **named colours**.
8. **A handoff between teammates moves the Task assignee** when a Task exists.

Synthesis, patterns better than either platform's:

- **Two rooms, one object.** A teammate's home thread uses a **DM layout**: avatar, name label, short stacked bubbles, your bubbles in the teammate's colour. Sessions keep Alan's **document layout**. The same session looks the same whether you reach it from Sessions or from a teammate's tree; only the badge differs. Promote moves a session from the document room into the DM room, and the room change itself tells you a colleague now exists.
- **Report = bubble + card.** The teammate posts one Devin-voiced line ("Checkout's fixed, PR #2449 is green. Nothing needs you."). Under it sits Capy's five-field card, with Devin's `ProofStrip` (screenshots, check chips, diff) inside the Outcome row. Lesson goes to the Notebook with a receipt and Undo.
- **Inbox as the contract, Task as the mirror.** Every ask is an inbox item, with an optional `task_id`. Answering it in the overlay, in Slack, or on the card resolves it everywhere, and provenance is recorded (you / you in Slack / relayed).
- **Trust ladder that starts at Capy's floor.** Default: "Open PRs, never merge; ask before spend." The ladder promotes from the track record ("12 PRs merged unchanged. Let Juno merge on green?").
- **Promote nudge and templates in one dialog.** Goal-first templates for people starting cold. A "From a session" tab plus a nudge after 3 same-theme sessions for people who discover the need while working.

## 3. Final position table

| # | Area | Pick | Reason |
|---|---|---|---|
| 1 | Core metaphor & coexistence | Hybrid | Devin's intern-who-can-lead with one word, "Session," for the work. Capy's Promote/Demote as the switch, with the teammate kept as its own entity. |
| 2 | Identity | Hybrid | Devin's three-bubble intro, colour carried into bubbles, and per-message avatar. Capy's accessories and named colours. Both: screen-face presence. |
| 3 | Creating | Hybrid | Devin's goal-first templates with cadence and proof promise, plus Capy's Promote tab and nudge. |
| 4 | Conversation | Devin (with New split) | A DM layout for teammates and a document layout for sessions makes "person vs workspace" visible. Proof inline. |
| 5 | Needs you | Devin | One inbox overlay is the contract. Task state only mirrors it, because many asks have no task. |
| 6 | Work units | Hybrid | Devin's session tree and breadcrumb, plus "Hand to a teammate." Capy's Task ↔ session ↔ PR chips, but only when a Task exists. |
| 7 | Teammate-to-teammate | Devin | Grants, handoff card, thread chips, first-hand approval. A handoff also moves the Task assignee (from Capy). |
| 8 | Memory & rules | Hybrid | Capy's human-editable Rules inherited by sessions. Devin's memory receipts and "Make this a rule?" as the growth moment. |
| 9 | Reporting | Hybrid | Devin's one-line bubble on top of Capy's five-field card with Devin's proof strip. |
| 10 | Cost & trust | Hybrid | Capy's never-merge default and per-report cost. Devin's trust ladder and pause-and-ask cap. Cost on a ring, not a header meter. |
| 11 | Channels & presence | Hybrid | Devin's reach (Slack asks with buttons, then PWA, then voice). Capy's subscribers and desktop notifications only on finished or needs-you. |
| 12 | Settings / employee file | Devin | A profile with a reputation line, a reassuring Danger zone, Notebook and Trust tabs. Capy's layered-instruction readout goes under Advanced. |
