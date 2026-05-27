# Storyboard

The storyboard is the contract for the whole video. Get it right and the rest is assembly.
**Present it to the user and wait for approval before generating any assets** — re-planning is
free, re-generating images is not.

## First: brainstorm the humor — references & memes (do this before the beats)

Before writing a single beat, brainstorm a list of **popular references, real people, and memes
tied to the topic**, and weave them through the storyboard. This is what makes the video *funny*
and shareable rather than a dry explainer — it's a deliberate ideation step, not an afterthought.

For the topic, list:
- **Real people** strongly associated with it, drawn as caricatures (e.g. for stocks: Elon, Trump,
  Buffett, Powell; for crypto: SBF, CZ). They become recurring characters or one-beat cameos.
- **Memes / formats** the audience already knows around the topic (wojak/"you" the little guy,
  "number go up", diamond hands, the bull vs bear, "this is fine", stonks).
- **Running gags** you can reuse across beats for a throughline.

Then assign these to beats — a caricatured figure delivering a line, a meme prop on a key word.
Aim for a recognizable reference or visual gag every few beats. When you present the storyboard,
include this reference/meme list so the user can add their own (they often have the best ones).

> **Caricatures of real people are fine and encouraged** — but keep them **obviously stylized
> doodle parody**, never photoreal. The crude hand-drawn style is itself the disclaimer. (The
> image model also refuses photoreal real-person likenesses but happily draws a cartoon caricature.)

## Narrative shape

Most explainers follow: **hook → problem → mechanism (the meat) → payoff/CTA**. For a
multi-step concept, make each step its own act with a recurring header word (in Buy-Borrow-Die,
the BUY / BORROW / DIE title words doubled as act headers — strong reuse and a throughline).

Open with a punchy hook (a shocking number, a "you're being lied to" framing). End with a clear
payoff and a follow CTA. Keep total runtime tight (~45–70s).

## Scene timing — varied 1–3s

A new beat (scene) every **1–3 seconds, deliberately varied**. Rapid-fire beats for punchlines,
slightly longer beats to let a concept land. Avoid a monotonous fixed cadence — variation is what
makes it feel alive. The narrator's sentence boundaries are natural beat boundaries.

**No beat runs longer than ~3s as a single static moment.** If a sentence takes 5–6s to speak,
that's not one beat — it's 2–3 sub-beats, each landing a new visual on a new keyword. A long beat
with one action stalls and viewers drop. This bites hardest in outros/CTAs (the "get the app"
ending), which tend to sprawl into slow product slides — break them into punchy sub-beats:
"own a slice" → slice pops; "AMD" → logo stamps on it; "$1" → price pill slams. If you catch
yourself writing a 5s+ beat, split it.

Keep total runtime punchy (~45–70s). The most "lecture-y" stretch (the deep mechanism explainer)
is usually the one to tighten — retention drops in long expository runs.

## Density — 2–3+ animated assets per beat (non-negotiable)

Every 2–3s beat must have **more than two assets, each animating in at its own moment**. A beat
is a tiny choreography, not a static slide. The cardinal sin (and the most common one) is a beat
with a single lonely element, or a transition/outro that goes sparse. If a beat only has one
idea, find the second and third visual: a label, a reaction, an arrow, a number, a prop.

## Word-synced choreography (the core technique)

Plan **which asset appears on which spoken word**. Write the storyboard so each beat lists its
VO line and the trigger word for each asset entrance. Example:

> **Beat — "Over the years, these stocks appreciate in value."**
> - on "stocks" → the money/stock pile pops in (left)
> - on "appreciate" → a green up-arrow chart shoots in (right)
> - on "value" → a "$300B" label stamps above the pile

This is what separates a real explainer from a slideshow: the visual lands the instant the word
is spoken. You'll get exact timestamps later from the VO's word-level timing; in the storyboard,
just name the trigger words.

## Reuse — treat all assets as a shared pool

Identify recurring characters (protagonist "you", the antagonist, supporting cast) and props
that appear across beats. These are generated once (Phase 3 gallery) and reused everywhere. Only
beat-specific new elements need fresh generation. In the storyboard, tag each asset **REUSE**
(from the shared pool) vs **NEW**. This keeps generation count and cost down and the cast
consistent.

**Keep the tags consistent** — an asset's first appearance is **NEW**, every later appearance is
**REUSE**, and every **REUSE** must point to something that's actually defined as **NEW**
somewhere (or pre-exists in `assets/layers/`). Don't tag the same asset NEW in one beat and REUSE
in another, and don't reference a REUSE asset that was never generated — the asset-generation
phase will either double-generate it or guess. Maintain the asset pool list as the single source
of truth and make every beat's assets resolve to it.

## Bridge beats — no dead transitions

Between acts, insert a short **bridge beat** that pivots the narrative and keeps the screen busy
(e.g., the antagonist appears and says the line that motivates the next act). Hard-cutting from
one act into the next with a silent gap is the weakest thing you can do — the earlier draft did
this and it visibly sagged. Bridges should be as dense as any other beat.

## Storyboard format to present

Save as `STORYBOARD.md` in the project and present a readable version. Per act, a table:

```
| t (approx) | On-screen event (assets + entrance) | VO line | Assets (REUSE / NEW) |
```

Plus a summary of: total runtime, the recurring cast, and the list of NEW assets to generate
grouped by act (so the user sees the generation scope). Ask explicitly for sign-off, and invite
edits to pacing, jokes, or which character represents whom.
