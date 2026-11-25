# Alan Teammates: what already exists (audit)

Source: fresh shallow clone of `tryalan-ai/alan` at `/Users/idleshubh/.alan/workspace/alan` (main), read on 2026-11-20. Read-only audit. Paths are relative to the repo root.

Legend: **SHIPPED** = built end to end (API + UI). **PARTIAL** = some layers exist. **MISSING** = nothing found. **PLANNED** = described in notes, not built.

## 0. How the feature is gated and wired

- Preview gate: org feature `multi_agent` **and** per-team switch `teams.teammates_enabled` ("Teammates (preview)" toggle). Routes return 404 without the org flag. `apps/api/src/services/teammates/multi-agent-access.ts`, `apps/web/src/features/settings/pages/team-settings/TeamTeammatesSetting.tsx`, migrations `apps/api/drizzle/0441_team_teammates_enabled.sql`, `0442_…`, `0458_teammate_avatar.sql`, `0462_…` (asks).
- Data: `teammates` (name, avatar_id, home_conversation_id, brief, status active|paused, last_active_at) `packages/shared/src/schema/conversations/teammates.ts`; `conversations.teammate_id` + `spawned_by_conversation_id` + `delegation` jsonb; `agent_messages` (mailbox); `agent_subscriptions`; `teammate_asks`.
- A Teammate = a manager agent that **never implements** (no edit/shell tools; only Alan Code or Claude Code allowed, `TEAMMATE_SUPPORTED_PROVIDER_IDS` in `packages/shared/src/validators/teammates.ts`). Default model Alan Code on `deepseek/deepseek-v4.1-flash`. Work happens in child sessions it spawns.
- Prompt: `packages/shared/src/agent/teammate-prompt.ts` (stable part + live part: roster, brief, session tree, rebuilt every dispatch).
- REST: `apps/api/src/routes/teammates/{teammates,subscriptions,multi-agent}.ts`. Hooks: `packages/api-hooks/src/{teammates,teammate-tree,teammate-asks,teammate-subscriptions}.ts`. Realtime: `TEAMMATE_CHANGED_EVENT` invalidations in `packages/api-hooks/src/application-event-dispatcher.ts`.
- MCP orchestration tools (`apps/api/src/services/mcp/tools/orchestration/tool-names.ts`): `spawn_session`, `finish_delegation`, `message_session`, `steer_session`, `stop_session_tree`, `list_my_sessions`, `get_session_summary`, `schedule_wakeup`, `update_teammate_brief`, `ask_person`, `list_teammates`, `subscribe_schedule|git|session`, `list_subscriptions`, `cancel_subscription`.
- Web: route `/teams/:teamId/teammates/:teammateId` (`apps/web/src/features/teammates/pages/TeammatePage.tsx`). Desktop app = same renderer. **No PWA route** (`notes/teammate-asks-delivery.md`).

## 1. Teammate identity

| Item | Status | Evidence / notes |
|---|---|---|
| Avatar system | SHIPPED | 8 "paper-cut" portraits (`paper-01..08`) on 4 tile colors (green/blue/purple/pink tokens `bg-avatar-*`). Default seeded by hash of teammate id (stable across renames); user can pick via "Change face". `apps/web/src/shared/components/TeammateAvatar.tsx`, `packages/shared/src/teammate-avatars.ts`, `apps/web/src/features/teammates/components/TeammateAvatarDialog.tsx`. Sizes sm/md/lg/xl. |
| Colors | PARTIAL | Only the avatar tile color. No per-teammate accent color in data model. |
| Per-teammate color carry-over (to its sessions, chips, tree) | MISSING | Child sessions/rows use generic `SessionStateMark`; no teammate color applied. |
| Name | SHIPPED | Required on create (max 80), "Rename" dialog `RenameTeammateDialog.tsx`. |
| Alias / handle | PARTIAL | Agents address peers as `teammate:<name>` in `message_session`; no user-facing @handle. Child sessions have an engine `nickname` deliberately hidden (`TeammateSessionTree.tsx` `teammateSessionTitle`). |
| Description / role line | PARTIAL | No description field. "Role" line is derived from the first line of the brief's Goal section (`packages/shared/src/agent/teammate-title.ts`, shown in `TeammatePanel.tsx`). Not human-editable. |
| Brief | SHIPPED (agent-only write) | Markdown ≤4k chars, written by the agent via `update_teammate_brief`, shown read-only as "How it works" in the overview (`TeammateBrief.tsx`). PATCH accepts only name/status/avatarId. |

## 2. Creation

| Item | Status | Evidence / notes |
|---|---|---|
| Create dialog | SHIPPED | `apps/web/src/shared/components/NewTeammateDialog.tsx`: "New teammate", fields "What should it take care of?" (job) + "Name", button "Create teammate". Sidebar `+` and empty-state "Add a teammate to take something off your plate". |
| Templates | PARTIAL | 4 hard-coded starter chips that fill name+job: Release Captain, PR Reviewer, Bug Triage, Dependency Keeper. No template gallery, no preset tools/subscriptions. |
| Goal-first | SHIPPED | Job field is autofocused and first; name second. Job becomes first message "Here's what I'd like you to take care of: …". |
| Execution target choice | PARTIAL | API accepts local/cloud/runtime/model; UI forces **cloud** + default team environment. |
| Promote a chat/session to teammate | MISSING | No API or UI. |
| Demote | PARTIAL | Only "Delete": stops everything, "its work moves back to your Sessions list", routines and brief removed (`TeammateMenu.tsx`). No convert-to-plain-session. |
| First-message intro | SHIPPED | Creation dispatches the first message; prompt instructs the teammate to introduce itself with a tentative role and run conversational onboarding (one question per turn, proposed agreement, save to brief). `teammate-prompt.ts`. |

## 3. Teammate chat (home thread)

Home thread renders in the normal `SessionChat` with `headerVariant="direct-chat"`, teammate avatar in header, composer "Message {name}" (`TeammatePage.tsx`).

| Item | Status | Evidence / notes |
|---|---|---|
| Summary vs long report message types | MISSING | Assistant messages are plain markdown. Prompt asks for outcome-first, batched short messages, but no distinct report type. |
| Work-step dividers "Worked for Xm" | SHIPPED (generic) | `packages/ui/src/chat/thread/components/WorkingStatus.tsx` / `WorkingEnvelope.tsx` ("Thinking", "Worked for {duration}") applies to all sessions. |
| "Started work" card | SHIPPED | `StartedWorkCard.tsx` + `lib/started-work.ts`: each `spawn_session` call renders as a card whose rows follow each child live and open it. |
| Agent-message / notice envelopes | SHIPPED | `AgentMessageCard.tsx`: "asks / replied / shared an update / changed direction / sent a heads-up", collapsible notice lines. Also used in child sessions. |
| Entity chips (PRs/tasks/sessions) | PARTIAL | `ContentLink.tsx` turns links into in-app links; `TurnArtifacts.tsx` shows artifact cards; started-work rows are session chips. No unified PR/task chip vocabulary in teammate messages. |
| Proof attachments (screenshots, test results) | PARTIAL | Generic: `TurnMedia.tsx`, `TurnArtifacts.tsx` (Plan/Test report/Document/Whiteboard). But a teammate cannot run tools itself; proof lives in child sessions and is not lifted into the teammate thread except as text/links. |
| Action cards / structured Q&A | SHIPPED | `TeammateAskCard.tsx`: question, 2-4 one-tap options with one recommended, free-text "Say it in your own words…", resolved state. Also generic `QuestionPrompt.tsx` / `AgentAskCard.tsx`. |
| Quote reply | SHIPPED (generic) | `ReplySelection.tsx` (select text → floating reply composer), `SessionThreadsPane.tsx` (threads/comments on messages). |
| Edited messages | MISSING | No edit-message affordance found in chat. |
| Hover actions | PARTIAL | `MessageActions.tsx`: copy, reply, comment (with count). No pin/react/retry-from-here specific to teammates. |
| Activity log | SHIPPED | Menu → "Activity log": mailbox traffic from → to, kind badge, state (Queued / Not delivered / Held back). `TeammateMessageList.tsx`. |

## 4. Sessions ↔ teammates

| Item | Status | Evidence / notes |
|---|---|---|
| Session tree under teammate (sidebar) | SHIPPED | `SidebarTeammates.tsx` section "Teammates" above Sessions; each row avatar + name + trailing (ask count badge / running mark / "Paused" / relative age); chevron expands nested tree (`TeammateSessionTree.tsx`), auto-expands when a child is selected. |
| Tree in overview pane | SHIPPED | `TeammateWorkList.tsx`: groups **Needs you / Working / Done** (Done shows 4, "Show N earlier"); subtitles "Working · 3m", "+2 helpers", "A helper is on it", "Stuck · …", "Done · …" or the delegation summary. |
| "Spawned by" chip / breadcrumb | SHIPPED | `TeammateWorkTrail.tsx` in `SessionChatViewHeader.tsx`: breadcrumb "Release Captain / Run checkout regression / Fix EUR rounding" (up to 3 ancestors), root links to the teammate page. |
| Separating plain sessions from teammate work | SHIPPED | Session list "kind" filter (automation / teammate / task) `apps/api/src/repositories/conversations/session-list/filters.ts`; "agent" filter choices = teammates (`SessionsPage.tsx`). |
| Switching plain session ↔ teammate | PARTIAL | Separate sidebar sections and routes (`/chats/:id` vs `/teammates/:id`). No in-chat switcher, no "hand this chat to a teammate". |
| Tabs | SHIPPED (generic) | Teammate rows and child sessions open via `useOpenInTab` / middle-click new tab; tab title = teammate name. |
| Limits | SHIPPED | Depth ≤3, ≤8 active children per parent, ≤30 sessions/teammate/day (`orchestration-limits.ts`, `spawn-guards.ts`). |

## 5. Needs-you (asks)

| Item | Status | Evidence / notes |
|---|---|---|
| Data model | SHIPPED | `teammate_asks`: question, short (sidebar form), why, options[{id,label,recommended}], status `open|answered|dismissed`, answer option/text, answered_by, work_conversation_id (`packages/shared/src/schema/conversations/teammate-asks.ts`). Limits: 2-4 options, ≤1 recommended (sorted first), question 200 chars, short 60, why 500. |
| Recommendation field | SHIPPED | `recommended` flag; rendered as primary button. |
| Create | SHIPPED | `ask_person` MCP tool; only the teammate home thread may ask (`ask-tools.ts`, `teammate-asks.service.ts`). |
| Shown in chat | SHIPPED | Inline `TeammateAskCard` in home thread. |
| Shown in sidebar | SHIPPED | Warning-colored count badge on the teammate row; presence flips to "Needs you". |
| Shown in header/overview | SHIPPED | Status pill "Needs your answer"; "Needs you" section with one-tap answers (`TeammateAskList.tsx`) plus child sessions in `needs_input`. |
| Global inbox / cross-teammate aggregation | PARTIAL | API `GET /teams/:teamId/teammate-asks` aggregates open asks across the user's teammates; only consumed by the sidebar badges. No "Needs you" inbox view; asks don't create Inbox notifications. `notes/teammate-asks-delivery.md` lists "global Needs you inbox" as out of scope. |
| Snooze / done / dismiss | MISSING | `dismissed` exists in the enum but no route or UI. No snooze, deadline, default, undo. |
| Resolved counters / history | PARTIAL | `GET /teammates/:id/asks?status=all` returns answered asks (chat shows them resolved). No counters. Newest 100 only. |
| Push channels for asks | MISSING | No Slack, email, mobile or OS notification for asks. |
| Is the loop working end to end? | **Yes, in current code** | ask_person → row → realtime `asks` invalidation → card/sidebar/overview → `POST /teammate-asks/:askId/answer` → conditional update + `sendFirstMessage` dispatch of "About "<question>": <answer>" with stable `clientMessageId ask-answer:<id>` into the home thread, waking the teammate. Covered by route tests (`apps/api/test/routes/teammates.test.ts` lines ~254-381: list, answer, refuse non-home, concurrent, retry). |
| The "503 at line ~191, loop fully broken" claim | **False** | Line 191 is `if (!ack.ok) throw new ApiError(503, "Couldn't deliver your answer. Try again.")` inside a transaction: only fires when the runtime dispatch rejects, and it rolls back so the ask stays open for retry (by design, documented in `notes/teammate-asks-delivery.md`). Real weaknesses: dispatch depends on the home thread's cloud runtime being reachable (a failed sandbox yields the 503 toast); only the teammate's owner can answer (`loadOwnedTeammate`); no dismiss. |

Presence states: teammate-level `working | waiting ("All quiet") | needs_you | paused` (`packages/api-hooks/src/teammate-tree.ts`); session-level `working | waiting | needs_input | failed | idle`; roster adds `paused`.

## 6. Teammate-to-teammate

| Item | Status | Evidence / notes |
|---|---|---|
| Roster | SHIPPED (agent-facing) | `list_teammates` + `## Your team` section in prompt (name, title, activity, active sessions, `mine`, `can_message`). `apps/api/src/services/teammates/roster.service.ts`. No human-facing roster page beyond the sidebar list. |
| Messaging | SHIPPED | `message_session` to `teammate:<name>` or id; kinds `request` (correlation id) / `reply` / `inform`; `steer` and `notice` system kinds. Mailbox with BullMQ retry, dedupe, batching of notices. `agent-mailbox*.ts`, `agent-message-queue.ts`. |
| Access grants / can_message | PARTIAL | Implicit: only teammates whose home thread the user can manage (in practice same creator). No explicit grant UI. |
| Manager / lead relationships | PARTIAL | Each teammate is a manager over its own session tree (ancestor-only steer/stop). No teammate-over-teammate hierarchy. |
| Handoff structure | PARTIAL | Prompt-enforced handoff template (Objective / Context / Constraints / Definition of done) for `spawn_session`. Structured terminal result via `finish_delegation` (`status completed|blocked|failed|cancelled`, `summary`, `evidence[]`) for bounded assignments (`packages/shared/src/runtime-v2/delegation.ts`). No `handoff` message kind (planned in research). |
| Broadcasts | MISSING | Deliberately not supported ("Ask one clear question… do not chat"). |
| Approval provenance (relayed vs first-hand) | PARTIAL | Enforced rule: agent messages never count as human approval; envelopes render as information. Ask answers are attributed (`answered_by_user_id`). No UI marking relayed vs first-hand approvals. |
| Loop guards | SHIPPED | 20 agent wakes / 5 min per recipient then `suppressed`; no echo; notice batching (1.5s, 60s after 10 turns); pause wins. |

## 7. Memory & rules

| Item | Status | Evidence / notes |
|---|---|---|
| Brief (durable memory) | SHIPPED | Goal, persona, working agreements, plan; injected every turn; survives compaction. |
| Human-editable brief | MISSING | Read-only in UI; human changes it only by chatting. |
| Memory files / lessons | MISSING (teammate-specific) | Generic session memory tools exist (`upsert_session_memory`, context graph), not wired as teammate memory. |
| Standing rules | PARTIAL | Only as text the agent records in the brief ("working agreements"). |
| Planned | PLANNED | Human-owned **mandate**, pinned `MEMORY.md`, daily log, proposed/approved decisions `D-###`, code facts, nightly consolidation (`notes/2026-10-04-persistent-teammate-agents-deep-dive.md` §3.1, §3.5). |

## 8. Reports

| Item | Status | Evidence / notes |
|---|---|---|
| Standard per-session report (outcome/deliverable/needs/cost/lesson) | PARTIAL | `finish_delegation` result (status + summary + evidence) for bounded assignments only, surfaced as Done/Stuck subtitles and a notice to the parent. Lifecycle notices carry title, outcome, last assistant text. No cost, needs or lesson fields; ordinary child sessions have no structured report. Planned: `turn_outcome` tool (`{outcome, notify, summary, next_wake}`) in research §3.2. |

## 9. Cost / budget

| Item | Status | Evidence / notes |
|---|---|---|
| Per-session cost | PARTIAL | Per-turn usage panel can show "Cost … USD" (`packages/ui/src/chat/thread/components/EventPanels.tsx`). |
| Per-teammate cost / caps | MISSING | Only count caps (30 sessions/day, wake caps). No spend tracking per teammate tree. |
| Usage analytics | PARTIAL | Org usage and analytics pages (`apps/web/src/features/organisation/pages/organisation/usage/*`, `features/analytics`), not teammate-scoped. |
| Planned | PLANNED | `daily_cost_cap_cents`, `budget_paused`, 80% warn, budget-override approval, spend vs cap in panel (research §3.1, §3.7, §3.8). |

## 10. Mid-run control

| Item | Status | Evidence / notes |
|---|---|---|
| Human steer/queue while running | SHIPPED (generic) | Mid-run messages queue/steer in any session (`packages/api-hooks/src/conversation-session/__tests__/mid-run-messages.test.tsx`). |
| Teammate steering children | SHIPPED | `steer_session`, `stop_session_tree` (ancestor only). |
| Pause / resume teammate | SHIPPED | Menu "Pause"/"Resume"; holds all mailbox delivery in the tree; "pause wins over recovery". |
| Stop-all kill switch (per teammate) | SHIPPED | "Stop everything it's doing" → `POST /teammates/:id/stop`, cancels queued messages. |
| Team-wide E-stop | MISSING | Only the team toggle (disables Teammates, stops subscriptions). Planned in research §3.8. |

## 11. Channels

| Item | Status | Evidence / notes |
|---|---|---|
| Slack | MISSING for Teammates | Slack integration exists for plain sessions (`apps/api/src/services/channels/slack/*`, Slack rules), but no teammate DM/routing. Explicitly out of scope in `notes/teammate-asks-delivery.md`. |
| Microsoft Teams | MISSING for Teammates | Teams channel exists for sessions only. |
| Email / voice | MISSING | |
| Mobile | MISSING | PWA has no teammate route/provider. |
| Git events / schedules (inbound) | SHIPPED | Subscriptions (see 12). Linked-PR sessions auto-hear reviews/CI/merge. |

## 12. Settings

| Item | Status | Evidence / notes |
|---|---|---|
| Teammate profile/settings page | PARTIAL | No settings page. Overview pane (right panel, inline ≥1280px, sheet below) + "…" menu: Pause/Resume, Stop everything, Rename, Change face, Activity log, Delete. |
| Instructions | PARTIAL | Only via chat → agent-maintained brief. |
| Model / provider choice | PARTIAL | API supports provider (Alan Code / Claude Code) and model; no UI. |
| Access / sharing | PARTIAL | Visibility follows home-thread access; only owner can manage/answer. No sharing UI. |
| Automations / schedules ("Routines") | SHIPPED | Agent-created subscriptions (schedule cron ≥5 min, git events, session lifecycle; 7-day default TTL, max 30; ≤20 per subscriber; 12 fires/h). Shown as **Routines** in overview with Pause/Resume/Cancel (`TeammateSubscriptions.tsx`, `subscriptions.service.ts`). Humans cannot create a routine directly. |
| Trust / autonomy levels | MISSING | Planned `autonomy: observe | propose | act_with_approval` (research §3.1). Prompt only discusses autonomy conversationally. |

## 13. Org / team view

| Item | Status | Evidence / notes |
|---|---|---|
| Map / org chart | MISSING | |
| Standup / digest | MISSING | Planned "digest" notification tier (research §3.8). |
| Team-level "Needs you" overview | MISSING (UI) | API exists (`/teams/:teamId/teammate-asks`). |

## 14. Proof-of-work surfaces

| Item | Status | Evidence / notes |
|---|---|---|
| Live browser/computer view | SHIPPED (generic) | Desktop/browser panel (`desktopMode` in `TeammatePage.tsx`; alan_browser panel). Teammate itself has no browser tools; view is per child session. |
| Diffs | SHIPPED (generic) | `TurnEdits.tsx`, `FileDiff.tsx` in child sessions. |
| Test reports / artifacts | SHIPPED (generic) | Artifacts (Plan, Test report, Document, Whiteboard), `TurnArtifacts.tsx`, `create_test_report`. |
| Proof rolled up to teammate level | MISSING | Delegation `evidence[]` strings only; no aggregated proof gallery on teammate page. |

## 15. Alan vocabulary (use these exact terms)

| Concept | UI term | Notes |
|---|---|---|
| Agent conversation | **Session** ("New Session"); route `/chats/:id` | Tools/older docs say *conversation* or *chat*. Visibility **Individual** / **Team**. |
| One round of agent work | **Turn**: **Working**, **Waiting for input**, **Worked**, **Stopped**; status line "Thinking", "Worked for {duration}" | |
| Persistent agent | **Teammate** / "New teammate" / "Teammates (preview)" | **Collision:** docs, sharing UI, Slack copy and presence use "teammate(s)" for *human* team members (glossary "Team sessions appear in teammates' session lists"). Teammates (agents) are not in the docs glossary at all. |
| Teammate's chat | home thread (internal); UI "Message {name}" | |
| Right pane | **Overview**, sections **Needs you**, **Working**, **Done**, **Routines**, **How it works** (= brief) | |
| Teammate status | **Working**, **All quiet**, **Needs you** / "Needs your answer", **Paused** | Session-level: Working, Waiting, Needs input, Failed, Idle. |
| Child session | "work", "piece of work", "helper(s)" in UI; *session* / *sub-session* internally | "Stuck" for failed/blocked. |
| Question to human | **ask** (internal), tool `ask_person`; UI "question", "Needs you", "Waiting on your answer" | |
| Subscriptions | **Routines** in UI; *subscriptions* in API/tools | |
| Agent-to-agent | **Activity log**; message kinds request/reply/inform/steer/notice ("asks / replied / shared an update / changed direction / sent a heads-up") | |
| Controls | "Pause", "Resume", "Stop everything it's doing", "Rename", "Change face", "Delete" | |
| Tracked work | **Task** (ID like `AIE-1234`), **Subtask**, **Epic**, **Cycle**, **Backlog** | |
| Outputs | **Artifact**: **Plan**, **Test report**, **Document**, **Whiteboard**; **Published link** | |
| Saved runs | **Automation** (formerly *workflow*; code still says workflow) | |
| Instructions packs | **Skill** (`/` in composer), **Plugin and MCP** | |
| Where it runs | **Execution target**: **Cloud**, **This computer**, **Remote**; **Cloud environment**, **Sandbox**, **Computer and team VM** | |
| Notifications | **Inbox** | |
| Memory | **Context graph and memory** | |
| Agent mode | **Mode**: **Agent** / **Plan** | |

## 16. Planned but unbuilt (from notes)

From `notes/2026-10-04-persistent-teammate-agents-deep-dive.md` §3 and `notes/teammate-asks-delivery.md`:

- Human-owned **mandate** separate from persona; `role_label`; `autonomy` (observe/propose/act_with_approval); `model_tier`, `active_hours`, heartbeat; `current_focus`.
- Wake pipeline with gate stack and structured `turn_outcome` (no_change/progress/done/blocked/needs_attention; notify none/digest/ping; next_wake).
- Notification tiers: silent board update → digest → ping; status chatter to a presence line.
- Per-teammate panel: current focus, next wake and why, today's spend vs cap, last 20 turns with outcomes, ping acceptance rate.
- "Needs you" overview across teammates; team E-stop.
- Budgets: daily run/cost caps, 80% warning, `budget_paused`, budget-override approval; approval-gated tools executed once on approval.
- Memory tiers: pinned MEMORY.md, daily log, approved decisions, code facts, consolidation with versioned revert.
- Message types `handoff` (moves ownership) and `escalate_human`.
- Asks: Slack, native mobile delivery, global Needs-you inbox, deadlines, automatic defaults, Undo, catch-up summaries.
- PWA teammate route.
- Feature map marks the teammate page as **uncovered** by E2E (`notes/feature-map.md` 12.14).
