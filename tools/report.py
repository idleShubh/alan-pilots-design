"""Build the Alan Teammates UX report as one self-contained HTML file (no scripts)."""
import base64
import io
import os
import sys

from PIL import Image

OUT = sys.argv[1]
SHOTS = "/tmp/alanx_out"
CRE = os.path.expanduser("~/.alan/workspace/teammates-design/creatures")


def img(path, alt, width=1440, crop=None, q=80):
    im = Image.open(path).convert("RGB")
    if crop:
        im = im.crop(crop)
    if im.width > width:
        im = im.resize((width, int(im.height * width / im.width)), Image.LANCZOS)
    b = io.BytesIO()
    im.save(b, "JPEG", quality=q, optimize=True)
    return f'<img loading="lazy" alt="{alt}" src="data:image/jpeg;base64,{base64.b64encode(b.getvalue()).decode()}">'


def fig(path, cap, crop=None, width=1440):
    return f'<figure>{img(path, cap, width, crop)}<figcaption>{cap}</figcaption></figure>'


def shot(name, cap, crop=None):
    return fig(f"{SHOTS}/p-{name}.png", cap, crop)


def src(*tags):
    cls = {"Devin": "devin", "Capy": "capy", "Grok": "grok", "New for Alan": "new", "Alan today": "alan"}
    return " ".join(f'<span class="src {cls[t]}">{t}</span>' for t in tags)


CSS = """
:root{--bg:#0f0f10;--panel:#17171a;--panel2:#1e1e22;--line:#2a2a30;--text:#e9e9ec;--muted:#a0a0aa;--accent:#7c9cff;--green:#4ade80;--orange:#f08a4b;--purple:#a78bfa;--yellow:#e9c46a;--blue:#60a5fa}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font:16px/1.6 -apple-system,BlinkMacSystemFont,"Inter","Segoe UI",Roboto,sans-serif}
.wrap{max-width:1080px;margin:0 auto;padding:48px 28px 120px}
h1{font-size:40px;line-height:1.15;margin:0 0 12px;letter-spacing:-.02em}
h2{font-size:28px;margin:72px 0 12px;padding-top:24px;border-top:1px solid var(--line);letter-spacing:-.01em}
h3{font-size:20px;margin:34px 0 8px}
p,li{color:#d6d6db}
.lead{font-size:19px;color:var(--muted);max-width:840px}
.meta{color:var(--muted);font-size:14px;margin-top:16px}
.toc{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:18px 26px;margin:32px 0}
.toc ol{margin:0;padding-left:20px;columns:2;column-gap:40px}
.toc a{color:var(--text);text-decoration:none}
figure{margin:22px 0 30px;background:var(--panel);border:1px solid var(--line);border-radius:14px;overflow:hidden;break-inside:avoid}
figure img{display:block;width:100%;height:auto}
figcaption{padding:12px 16px;color:var(--muted);font-size:14px;border-top:1px solid var(--line)}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.grid2 figure{margin:8px 0}
.callout{border-left:3px solid var(--accent);background:var(--panel2);padding:14px 18px;border-radius:0 10px 10px 0;margin:18px 0;break-inside:avoid}
.callout.psych{border-color:var(--purple)}
.callout.why{border-color:var(--green)}
.callout.drop{border-color:var(--orange)}
.tag{display:inline-block;font-size:12px;padding:2px 8px;border-radius:999px;border:1px solid var(--line);color:var(--muted);margin-right:6px}
.tag.psych{color:var(--purple);border-color:#4c3d7a}.tag.why{color:var(--green);border-color:#1f5134}.tag.drop{color:var(--orange);border-color:#6b3a1c}
.src{display:inline-block;font-size:12px;font-weight:600;padding:1px 9px;border-radius:999px;margin:0 4px 0 0;vertical-align:2px}
.src.devin{background:#1d2a44;color:#8fb3ff}.src.capy{background:#3b2a1a;color:#f2b27a}.src.grok{background:#2a2a2a;color:#e5e5e5;border:1px solid #444}.src.new{background:#1a3326;color:#6ee7a7}.src.alan{background:#26262c;color:#cfcfd6}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14.5px;break-inside:avoid}
th,td{border-bottom:1px solid var(--line);padding:9px 10px;text-align:left;vertical-align:top}
th{color:var(--muted);font-weight:600;background:var(--panel)}
td code,p code,li code{background:#26262c;padding:1px 6px;border-radius:5px;font-size:13.5px}
.diagram{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:22px;font-family:ui-monospace,Menlo,monospace;font-size:13.5px;white-space:pre;overflow:auto;color:#d9d9e0}
.tl{border-left:2px solid var(--line);margin:18px 0 18px 8px;padding-left:22px}
.tl div{position:relative;margin:0 0 14px}
.tl div:before{content:"";position:absolute;left:-29px;top:7px;width:12px;height:12px;border-radius:50%;background:var(--panel2);border:2px solid var(--accent)}
.tl div.x:before{border-color:var(--orange)}
.tl b{color:var(--text)}
.tl span{color:var(--muted);font-size:14px}
pre{background:#121215;border:1px solid var(--line);border-radius:12px;padding:18px;overflow:auto;font-size:13.5px;line-height:1.55;white-space:pre-wrap}
@media print{body{background:#0f0f10;-webkit-print-color-adjust:exact;print-color-adjust:exact}h2{break-before:page}.wrap{padding-top:24px}}
@media(max-width:800px){.grid2{grid-template-columns:1fr}.toc ol{columns:1}}
"""


def build():
    s = []
    a = s.append
    a(f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Alan Teammates: UX teardown and design rationale</title><style>{CSS}</style></head><body><div class="wrap">
<h1>Alan Teammates: the UX teardown, and where every idea came from</h1>
<p class="lead">How Alan Teammates should look, feel and behave, built from the Devin Bots and Capy Captains teardowns, Grok's bot creator, an audit of what Alan already ships, a three-agent design debate and thirteen rounds of iteration with Shubh. Every section says which product inspired it, what we kept, what we changed, and the psychology behind it.</p>
<p class="meta">Written 21 Nov 2026 · Prototype: <code>alan-teammates-prototype-r13-blink.html</code> · All screenshots are from the working prototype, built on Alan's real design tokens.</p>
<div class="toc"><b>Contents</b><ol>
<li><a href="#tldr">TL;DR</a></li><li><a href="#how">How we got here</a></li><li><a href="#model">The mental model</a></li><li><a href="#place">Where teammates live in Alan</a></li>
<li><a href="#identity">Identity: the monster family</a></li><li><a href="#emotion">Emotion and motion</a></li><li><a href="#hire">Hiring a teammate</a></li><li><a href="#chat">The teammate chat</a></li>
<li><a href="#needs">Needs you</a></li><li><a href="#squad">Leads, squads and handoffs</a></li><li><a href="#settings">Settings: the employee file</a></li><li><a href="#trust">Trust, cost and clearances</a></li>
<li><a href="#psych">Psychology principles</a></li><li><a href="#map">Inspiration map</a></li><li><a href="#built">Already in Alan vs new</a></li><li><a href="#brief">Build brief and open questions</a></li>
</ol></div>

<h2 id="tldr">1. TL;DR</h2>
<ol>
<li><b>Alan stays exactly as it is.</b> Teammates are added through one sidebar row, "Teammates", that slides the sidebar into a dedicated teammates view, and back. {src("Devin","Alan today")}</li>
<li><b>A teammate is a junior colleague you manage, not a bot you prompt.</b> It has a face, a name, a job, ground rules you wrote, a track record and a budget. Some teammates are <b>Leads</b> who run a small <b>Squad</b>. {src("Devin","Capy")}</li>
<li><b>Each teammate is a little monster</b> with its own colour and silhouette, five mood faces and blinking eyes, so you can see who is working, waiting or stuck at a glance. {src("New for Alan")}</li>
<li><b>Hiring takes one screen:</b> pick a ready-made job or start blank, then a name, a look and a colour. A job-like name such as "UI/UX" tells the teammate its job; the first chat confirms it. {src("Grok","Devin")}</li>
<li><b>The chat follows Devin:</b> a sticky face and name pill, stacked bubbles, proof inside the message, one question with a recommendation, receipts for memory and automations. {src("Devin")}</li>
<li><b>Every finished piece of work ends in a report card:</b> a one-line headline, a proof strip, then Outcome, Deliverable, Needs, Cost and Lesson. {src("Devin","Capy")}</li>
<li><b>"Needs you" is the attention contract:</b> one card over the chat, with snooze, auto-advance and a counter of what you resolved today. If it isn't there, you don't need to worry. {src("Devin")}</li>
<li><b>Trust is earned and written down:</b> every teammate starts with "opens PRs, never merges". It asks before spending more, and only takes approvals from you first-hand. {src("Devin","Capy","New for Alan")}</li>
</ol>

<h2 id="how">2. How we got here</h2>
<p>The work started from two teardowns Shubh shared (Devin Bots and Capy Captains), then went through research, a debate and thirteen hands-on rounds. Several directions were tried and dropped; they are kept here because the reasons matter.</p>
<div class="tl">
<div><b>Research.</b> <span>Read both teardowns end to end. Audited Alan's code: teammates already exist as a preview (manager agents, session tree, asks, roster, routines), so the gap was psychology and UI, not capability. Pulled Alan's real design tokens from <code>DESIGN.md</code> and <code>packages/ui</code>.</span></div>
<div><b>The debate.</b> <span>One agent argued for Devin, one for Capy. Each wrote an opening brief and a rebuttal, then a third agent acting as a senior UX and engineering judge ruled on all 12 areas. Its big idea: <i>one character, two states</i>. A session is Alan; a teammate is Alan with a badge.</span></div>
<div class="x"><b>Round 1–2: a capsule-robot mascot.</b> <span>The Alan logo turned into a robot with a screen face (pixel, soft and flat versions). Rejected: it didn't feel like a colleague.</span></div>
<div class="x"><b>Round 3: monogram glyphs.</b> <span>Initials drawn with the logo's capsule stroke. Dropped in favour of characters.</span></div>
<div><b>Round 4–5: the creature family.</b> <span>Four families generated (capsule beans, office animals, little monsters, sprouts). Shubh picked the little monsters.</span></div>
<div><b>Round 6–8: hiring.</b> <span>Rebuilt around Grok's three choices (shape, colour, name), then merged with Devin's job templates on one screen, with the blank editor first.</span></div>
<div class="x"><b>Round 9: a separate rail and two spaces.</b> <span>Devin-style left rail with a Sessions space and a Teammates space. Rejected: it changed Alan's own UI. Replaced by a single Teammates row that drills in.</span></div>
<div><b>Round 10: Devin, faithfully.</b> <span>Settings as a modal (never a new tab), sticky identity header, bubble groups, hover actions, status labels, the needs-you card over the chat, receipts and the save-secret card.</span></div>
<div><b>Round 11–13: emotion.</b> <span>Five mood faces per monster, per-state motion, then toned down to blinking eyes and barely-there movement.</span></div>
</div>

<h2 id="model">3. The mental model</h2>
<p>The founders' framing was binding: plain <b>Sessions</b> and persistent <b>Teammates</b> live side by side, and you can move between them both ways. The metaphor is <b>an intern you manage</b>, blended with <b>a lead who runs a squad</b>.</p>
<div class="diagram">  YOU (the manager)
    │  hire · give jobs · answer "Needs you" · approve first-hand
    ▼
  TEAMMATES  (a face, a name, a job, ground rules, a badge)
    │   Juno ★ Lead ── squad ──► Raj (QA), Mo (CI)
    │   Ada (Product Engineer) · Mae (Support) · Nova (Release Writer)
    │   each one starts and owns its own SESSIONS
    ▼
  SESSIONS  (the unit of work, same as plain Alan sessions)
    │   report card when done · one question if stuck
    ▼
  PRs · Tasks · Docs · Notebook lessons

  Switch both ways:  Make this a teammate · Hand to … · @Ada take this · Talk to this session directly</div>
<div class="callout psych"><span class="tag psych">Psychology</span> Devin makes delegation feel like managing a person: you talk to one teammate who owns the outcome, and the worker sessions sit one click deeper. Capy adds the idea of a lead with a crew, which turns "babysitting a bot" into "having a tech lead". Alan uses both: interns by default, Leads when you give them a squad.</div>
<table><tr><th>Term</th><th>Meaning</th><th>Instead of</th></tr>
<tr><td><b>Teammate</b></td><td>The AI colleague (fixed product name)</td><td>Bot, Captain</td></tr>
<tr><td><b>Session</b></td><td>The only word for a unit of work</td><td>Crew thread, helper, task run, child</td></tr>
<tr><td><b>Lead / Squad</b></td><td>A teammate you've given other teammates to run</td><td>Manager bot, Captain, crew</td></tr>
<tr><td><b>Job · Ground rules · Notebook</b></td><td>What it owns · rules you set (every session inherits them) · what it learned</td><td>Brief, CREW.md, NOTES.md, memory</td></tr>
<tr><td><b>Clearances</b></td><td>What it may do without asking, earned and revocable</td><td>Autonomy levels, "act quietly"</td></tr></table>

<h2 id="place">4. Where teammates live in Alan</h2>
<p>{src("Devin","Alan today")} Devin separates Sessions from Bots with a left rail, so each has its own sidebar. We tried that, and it broke Alan's UI. The final design keeps Alan's sidebar exactly as it is (team switcher, New Session, Inbox, Pull Requests, More, Sessions) and adds one row: <b>Teammates</b>, showing a small stack of faces and a needs-you count.</p>
<div class="grid2">{shot("r-home","Alan, unchanged. The only addition is the Teammates row above Sessions.")}{shot("r-ada","Clicking it slides the sidebar into the teammates view: pinned faces, the list, Needs you, and the selected teammate's sessions.")}</div>
<div class="callout why"><span class="tag why">Why this works</span> People who don't use teammates see an uncluttered Alan. People who do get a dedicated space they can go deep in: pinned faces like favourites in a messenger, previews that read like DMs, and one Needs-you list. The back arrow always returns to Alan as it was.</div>
<p>A session a teammate started still opens as a normal Alan session, with a breadcrumb back to the teammate, a note that it inherits that teammate's ground rules, and a composer that says "you're talking to the session directly".</p>
{shot("r-sess","A teammate's session: breadcrumb back to Ada, inherited ground rules, and a direct-message composer.")}

<h2 id="identity">5. Identity: the monster family</h2>
<p>{src("Devin","New for Alan")} Devin gives each bot a face, a colour that tints your chat bubbles, and a first-person voice. Capy uses capybaras with accessories. We tried a robot made from the Alan logo, then monogram glyphs, and finally generated four creature families. The little monsters won: each one has a distinct silhouette, colour and job prop, and they stay readable at 24px.</p>
{fig(f"{CRE}/compare.png","The four creature families we generated. C, the little monsters, was chosen.", width=1200)}
<table><tr><th>Teammate</th><th>Monster</th><th>Role</th></tr>
<tr><td>Juno</td><td>Orange, antenna, clipboard and star</td><td>Release Lead (runs Raj and Mo)</td></tr>
<tr><td>Ada</td><td>Green, one eye, laptop</td><td>Product Engineer</td></tr>
<tr><td>Raj</td><td>Blue, horns, magnifier</td><td>QA Tester</td></tr>
<tr><td>Mae</td><td>Purple, headset</td><td>Support Triage</td></tr>
<tr><td>Mo</td><td>Pink, wrench</td><td>Infra &amp; CI</td></tr>
<tr><td>Nova</td><td>Yellow, coffee</td><td>Release Writer</td></tr></table>
<div class="callout psych"><span class="tag psych">Psychology</span> A face, a name and a first-person greeting switch on social instincts, so people say "ask Ada" rather than "run the QA bot". A named colour gives people a word for it ("the green one"), and carrying that colour into your own chat bubbles tells you who you're talking to (Devin's colour carry-over). We dropped pronouns on purpose: they added friction without adding warmth.</div>
<div class="callout drop"><span class="tag drop">Tried and dropped</span> The capsule robot (the Alan mark with a screen face) felt like a mascot, not a colleague. The monogram glyphs were clean, but nobody pictures a coworker as a letter.</div>
<div class="grid2">{fig(f"{SHOTS}/team.png","Round 1: the capsule-robot family. Dropped.", width=900)}{fig(f"{SHOTS}/g0.png","Round 3: monogram glyphs. Dropped.", crop=(0,0,1240,1400), width=900)}</div>

<h2 id="emotion">6. Emotion and motion</h2>
<p>{src("New for Alan")} Devin's faces are static; status lives in text. We wanted the face itself to tell you what a teammate is doing. Each monster has five mood faces, and the avatar switches automatically: a teammate with an open question shows the hand-up face, and answering it switches to working.</p>
{fig(f"{SHOTS}/moods.png","Every teammate, five moods: All quiet, Working, Needs you, Stuck, Paused.", width=900)}
<table><tr><th>Status</th><th>Face</th><th>Motion (deliberately subtle)</th></tr>
<tr><td>All quiet</td><td>Calm smile</td><td>Blinks, barely-there breathing</td></tr>
<tr><td>Working</td><td>Eyes down, concentrating</td><td>Slow small nod, typing dots, coloured ring</td></tr>
<tr><td>Needs you</td><td>Eyes wide, hand up</td><td>A gentle lean every few seconds, amber ring and "!"</td></tr>
<tr><td>Stuck</td><td>Worried, sweat drop</td><td>Still; the face does the work. Red ring.</td></tr>
<tr><td>Paused</td><td>Asleep</td><td>Greyed out, a floating "z"</td></tr></table>
<div class="callout psych"><span class="tag psych">Psychology</span> Blinking is the cheapest signal that something is alive. Each teammate blinks on its own rhythm (every 3.6–6.5 seconds, sometimes twice), so a row of them never moves in sync and never looks mechanical. The first motion pass was too bouncy and read as noise; the lesson was that a mood face carries the state and motion should only add life on top.</div>

<h2 id="hire">7. Hiring a teammate</h2>
<p>{src("Grok","Devin","Capy")} Creation was the biggest pain point in Alan's current flow. Grok's bot creator showed how little you need: a big live preview, a shape, a colour and a name. Devin showed how much a ready-made job helps an engineer who just wants help with a known task. Capy showed that any good session can be promoted into a teammate.</p>
<div class="grid2">{shot("r-hire-blank","One screen. Blank by default: name, six monsters, eleven colours. Ready-made jobs sit at the bottom.")}{shot("r-hire-qa","Picking a job (QA Tester) fills in the name, the look and what it will do: when it runs, the proof it brings, its rules.")}</div>
<ul>
<li><b>Two clicks for a ready-made job:</b> + → pick a job → "Hire QA Tester". Nine jobs ship with Alan: Product Engineer, PR Reviewer, QA Tester, Bug Fixer, CI Keeper, Release Writer, Docs Keeper, Support Triage and Lead.</li>
<li><b>The name is the brief:</b> start blank and type "UI/UX", and the line under the name says "Sounds like a UI/UX reviewer". The teammate confirms that in its first chat. A person's name like "Alex" asks "What should I work on?" instead.</li>
<li><b>No "next" button and no settings forms.</b> Everything is visible before you commit, and everything is editable afterwards.</li>
<li><b>Promote a session:</b> any session's menu has "Make this a teammate". It keeps the session's history and rules.</li>
</ul>
<div class="grid2">{shot("r-hire-hired","The first chat: it introduces itself with its job, routine, proof, rules and first task.")}{shot("r-hire-run","&quot;Start now&quot; kicks off its first session immediately; it appears under the teammate.")}</div>
<div class="callout psych"><span class="tag psych">Psychology</span> You meet a new hire, then agree the job in conversation. You don't fill in a form about them first. Picking a face and a name is fun and fast, and the first chat makes the teammate feel like it understood you.</div>

<h2 id="chat">8. The teammate chat</h2>
<p>{src("Devin","Capy")} The chat follows Devin's message anatomy closely, because that is where the "colleague" feeling comes from.</p>
{shot("r-ada","Ada's chat: sticky face and name pill (amber when it needs you), stacked bubbles with the face beside the last one, a report card with proof, and a status-labelled question.")}
<table><tr><th>Element</th><th>Source</th><th>What it does</th></tr>
<tr><td>Sticky identity header</td><td>{src("Devin")}</td><td>Big face, name pill; the pill shows "· 1 needs you" in amber</td></tr>
<tr><td>Bubble groups</td><td>{src("Devin")}</td><td>Name and time above, short stacked bubbles, face next to the last one; cards hang underneath</td></tr>
<tr><td>Hover actions</td><td>{src("Devin")}</td><td>Copy, Reply (quotes the message into the composer), More</td></tr>
<tr><td>Status labels and Q/A answers</td><td>{src("Devin")}</td><td>"● Needs you" turns into "● Addressed"; your answer shows as "Q: … / answer"</td></tr>
<tr><td>Report card</td><td>{src("Devin","Capy")}</td><td>A one-line headline, a proof strip (screenshots, checks, diff, PR), then Capy's Outcome / Deliverable / Needs / Cost / Lesson</td></tr>
<tr><td>Receipts</td><td>{src("Devin")}</td><td>"Updated memory: …", "Created automation: …"</td></tr>
<tr><td>Warning callout and save-secret card</td><td>{src("Devin")}</td><td>The teammate brings the exact control you need into the chat, with Org / teammate / repo scope</td></tr>
<tr><td>"Make this a ground rule?"</td><td>{src("Devin","Capy")}</td><td>A correction becomes a rule every session inherits (Capy's CREW.md, but owned by you)</td></tr>
<tr><td>Composer</td><td>{src("Devin")}</td><td>"Ask Ada to build features, fix bugs, or work on your code", with /, mic, call and a suggested reply</td></tr></table>
{shot("r-mo","Mo is stuck: an amber warning callout, then a save-secret card with scope toggles. Saving it resolves the question and adds the receipts.")}
<div class="callout psych"><span class="tag psych">Psychology</span> Receipts build trust. An intern who says "done" is believed; one who says "done, 5/5 checks, screenshots attached, PR #2449" is trusted. Putting the proof inside the message means checking costs nothing.</div>

<h2 id="needs">9. Needs you</h2>
<p>{src("Devin","Capy")} This is the most important pattern for the intern feeling. Anything that needs a human becomes a typed item (Decisions, Reviews, Blocked) instead of a message buried in chat.</p>
{shot("r-inbox","The needs-you card opens over that teammate's chat: 1/4 with ↑↓, the teammate's recommendation, Dismiss ▾ (snooze) and Done. The composer switches to &quot;Replying to …&quot;.")}
<ul><li>Snooze for an hour, until tomorrow at 9, until next Monday, or indefinitely. Auto-advance jumps to the next teammate's question.</li>
<li>A relayed approval is flagged ("Relayed by Juno · not accepted"): merges, spend and deploys need your word first-hand.</li>
<li>The sidebar groups Needs you by type and keeps a "resolved today" list with struck-through items, a small reward loop.</li>
<li>The question is the source of truth. When it belongs to a Task, the task mirrors it (Capy's idea, without forcing every question onto a task).</li></ul>
<div class="callout psych"><span class="tag psych">Psychology</span> With a real intern, the hard part is knowing when they need you. Devin turns that into a contract: if it isn't in Needs you, you don't need to worry. That removes the urge to babysit.</div>

<h2 id="squad">10. Leads, squads and handoffs</h2>
<p>{src("Devin","Capy","New for Alan")} Devin's manager bots coordinate other bots through threads; Capy's Captains run their own crew through issues. Alan's Lead hands work over with a <b>handoff card</b> that appears in both chats: Goal, Done when, Stop if, Report back and Budget, with a live status (Sent → Accepted → Working → Delivered). It moves the Task's assignee when a Task exists, and bot-to-bot chatter collapses to one line ("↳ 3 replies").</p>
{shot("r-juno","Juno (Lead) plans the week and hands the flaky e2e work to Raj. The same card appears in Raj's chat.")}
<div class="callout psych"><span class="tag psych">Psychology</span> Watching teammates hand off, hold and escalate makes you feel like a leader with leverage. Visible structure and limits (relayed approvals are refused) keep it from feeling out of control.</div>

<h2 id="settings">11. Settings: the employee file</h2>
<p>{src("Devin")} The gear (or clicking the name pill) opens a modal over the chat, never a new tab. It mirrors Devin's employee file: a big avatar card with a rename and a reputation line ("21 PRs merged ›"), then Access, Tools and Behavior.</p>
{shot("r-set","General: avatar card, Shared with, Slack, Microsoft Teams, Instructions, Archive. Left nav: Access, Tools (Connections, Automations, Secrets, Machines) and Behavior (Memory, Clearances, Usage limits, Pull requests, Analytics).")}

<h2 id="trust">12. Trust, cost and clearances</h2>
<p>{src("New for Alan","Capy","Devin")} Neither product gets this fully right, so these were the judge's rulings:</p>
<ul><li><b>Default clearance:</b> opens PRs, never merges (Capy's crew rule), and asks before spending.</li>
<li><b>Earned autonomy:</b> "My last 12 PRs merged unchanged. Want me to merge on green from now on?" Granting it writes a dated, revocable line on the teammate's settings.</li>
<li><b>No dollar meter on the face:</b> spend is a ring under Usage limits and a line on every report. At 80% the teammate asks you through Needs you instead of stopping mid-task (Devin's quota cliff, fixed).</li>
<li><b>No "act quietly" mode:</b> quiet in notifications, never quiet in the record.</li>
<li><b>Stop everything:</b> one action stops a teammate's sessions and posts a summary: what stopped, what's left open, nothing lost.</li></ul>

<h2 id="psych">13. Psychology principles</h2>
<table><tr><th>Principle</th><th>In the teammate's voice</th><th>Source</th></tr>
<tr><td>Ownership, not prompts</td><td>"I own release notes now. You'll get a draft every Thursday by 10."</td><td>{src("Devin")}</td></tr>
<tr><td>Proof beats claims</td><td>"Fixed. 5 of 5 checks pass, screenshots below."</td><td>{src("Devin")}</td></tr>
<tr><td>One question, with a recommendation</td><td>"Two ways to fix it. I'd go with B, it's a one-line change. OK?"</td><td>{src("Devin")}</td></tr>
<tr><td>The attention contract</td><td>"Nothing needs you today. I'll ping you if that changes."</td><td>{src("Devin")}</td></tr>
<tr><td>Honest about limits</td><td>"I couldn't test the guest-tenant case, so that part is untested."</td><td>{src("Devin","Capy")}</td></tr>
<tr><td>Visible growth</td><td>"Noted: staging needs DOGFOOD_PAT. I'll remember." · "Make this a ground rule?"</td><td>{src("Devin","Capy")}</td></tr>
<tr><td>Earned trust, written down</td><td>"12 merges in a row went through unchanged. Merge on green from now on?"</td><td>{src("New for Alan")}</td></tr>
<tr><td>First-hand consent</td><td>"Juno passed on your OK, but merging needs it from you directly."</td><td>{src("Devin")}</td></tr>
<tr><td>Small wins, counted</td><td>"9 resolved today" · "21 PRs merged"</td><td>{src("Devin")}</td></tr>
<tr><td>Brevity is respect</td><td>"Checkout's fixed, PR #2449 is green. Full report below."</td><td>{src("Devin","Capy")}</td></tr>
<tr><td>A face that tells you</td><td>Hand up when it needs you, eyes down when working, asleep when paused</td><td>{src("New for Alan")}</td></tr></table>

<h2 id="map">14. Inspiration map</h2>
<table><tr><th>Area</th><th>Inspired by</th><th>What we took</th><th>What we changed for Alan</th></tr>
<tr><td>Placement</td><td>{src("Devin")}</td><td>A dedicated space for bots</td><td>One sidebar row that drills in; Alan's own UI untouched</td></tr>
<tr><td>Metaphor</td><td>{src("Devin","Capy")}</td><td>Intern you DM; captain with a crew</td><td>Intern by default, Lead when given a squad; one noun: Session</td></tr>
<tr><td>Identity</td><td>{src("Devin","Capy")}</td><td>Faces, colour carry-over, accessories</td><td>Monster family with mood faces and blinking; no pronouns</td></tr>
<tr><td>Creation</td><td>{src("Grok","Devin","Capy")}</td><td>Shape + colour + name; job templates; promote a thread</td><td>One screen, blank first, jobs below; the name is the brief</td></tr>
<tr><td>Chat</td><td>{src("Devin")}</td><td>Bubbles, identity header, hover actions, receipts, cards</td><td>Proof strip plus Capy's five-field report</td></tr>
<tr><td>Needs you</td><td>{src("Devin","Capy")}</td><td>Typed inbox, snooze, auto-advance, counters</td><td>The question is the truth; tasks mirror it</td></tr>
<tr><td>Teammate to teammate</td><td>{src("Devin","Capy")}</td><td>Manager bots, relayed decisions; issue-based crews</td><td>Handoff card that moves the assignee; relayed approvals refused</td></tr>
<tr><td>Rules and memory</td><td>{src("Capy","Devin")}</td><td>CREW.md / NOTES.md; memory files</td><td>Job and Ground rules owned by you, Notebook by the teammate</td></tr>
<tr><td>Settings</td><td>{src("Devin")}</td><td>Employee-file modal</td><td>Adds Clearances; Microsoft Teams next to Slack</td></tr>
<tr><td>Cost and trust</td><td>{src("Capy","Devin")}</td><td>Visible cost; spend caps; never merge</td><td>Ring, not meter; ask at 80%; earned, dated clearances</td></tr></table>

<h2 id="built">15. Already in Alan vs new</h2>
<p>The code audit confirmed most of the engine exists; the work is mainly UI.</p>
<table><tr><th>Already shipped (preview)</th><th>New in this design</th></tr>
<tr><td>Teammates as manager agents that start sessions; session tree in the sidebar; breadcrumbs</td><td>Teammates row + drill-in sidebar; pinned faces; sticky identity header</td></tr>
<tr><td>Asks with a recommended option; the Needs-you loop works end to end</td><td>Needs-you card with snooze, dismiss, auto-advance, resolved-today counter</td></tr>
<tr><td>Brief, roster, teammate-to-teammate messages with loop guards</td><td>Editable Job / Ground rules / Notebook; handoff card; approval provenance</td></tr>
<tr><td>Routines (schedules, git events); pause; stop everything</td><td>Clearances, budget ring and the 80% ask; people can create routines</td></tr>
<tr><td>Goal-first create dialog with 4 starter jobs; 8 paper-cut portraits</td><td>One-screen hiring with 9 jobs; monster family with moods and blinking</td></tr>
<tr><td><code>finish_delegation</code> returns status, summary, evidence</td><td>Report card: headline, proof strip, five fields</td></tr></table>

<h2 id="brief">16. Build brief and open questions</h2>
<pre>BUILD (in priority order)
1. Sidebar: add one "Teammates" row (face stack + needs-you count) that slides the sidebar into
   the teammates view (pinned faces, list, Hire, Needs you, selected teammate's sessions, back arrow).
2. Hiring: one sheet. Blank editor on top (preview, name, 6 monsters, colours), 9 jobs below.
   Name-to-job inference; first chat confirms the job; "Start now" starts the first session.
3. Chat: identity header, bubble groups, hover actions, status labels, Q/A answers, receipts,
   report card (headline, proof strip, Outcome/Deliverable/Needs/Cost/Lesson).
4. Needs you: card over the chat, ↑↓, snooze menu, Done, auto-advance, "Replying to" composer,
   resolved-today list. Provenance on relayed approvals.
5. Settings modal: General, Access, Tools, Behavior (Memory, Clearances, Usage, PRs, Analytics).
6. Mascot: 6 monsters × 5 moods, colour variants, blinking lids; status ring and badges.
7. Lead/squad: handoff card that moves the Task assignee; collapsed bot-to-bot lines.
8. Trust: default clearances, earned clearances with dates, budget ring, 80% ask.</pre>
<h3>Open questions</h3>
<ul>
<li><b>Mascot art for production:</b> the current faces came from an image generator. They should be redrawn as clean vectors so colour variants and blinking are exact, not approximations.</li>
<li><b>A "done" face:</b> today, done uses the calm face plus a tick. A celebrating face per monster is a small add.</li>
<li><b>More than 9 jobs:</b> past about 12, the job strip needs a "See all jobs" gallery with categories, and later company-made jobs.</li>
<li><b>Channels:</b> Slack and Microsoft Teams first (questions with buttons, answers counted as first-hand), mobile after.</li>
<li><b>Mobile and narrow screens:</b> the prototype was built and checked at desktop size only.</li>
</ul>
<h3>Sources</h3>
<ul><li>Devin Bots UX teardown, and Capy Captains UX teardown (shared by Shubh, 20 Nov 2026).</li>
<li>Grok bot creator (screenshot shared by Shubh): shape, colour and name.</li>
<li>Alan code audit: <code>teammates-design/research/alan-teammates-audit.md</code> and <code>alan-design-system.md</code>.</li>
<li>Design debate: <code>research/debate-1-*</code>, <code>debate-2-*</code>, judge's verdict <code>debate-3-verdict.md</code>.</li>
<li>Prototype and assets: <code>teammates-design/prototype/</code>, <code>creatures/</code>; Figma file "Alan Teammates · Creature family explorations".</li></ul>
</div></body></html>""")
    return "".join(s)


open(OUT, "w", encoding="utf-8").write(build())
print(OUT, os.path.getsize(OUT) // 1024, "KB")
