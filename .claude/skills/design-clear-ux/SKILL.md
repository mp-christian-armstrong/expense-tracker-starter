---
name: design-clear-ux
description: Design and refine exceptional application UX and UI with intuitive workflows, clear information architecture, concise copy, and distinctive visual craft. Use for new app screens, dashboards, forms, admin tools, portals, navigation, onboarding, responsive interfaces, or critiques and redesigns of confusing, wordy, cluttered, or card-heavy applications. Apply alongside the relevant implementation or Figma skill; do not replace required tool workflows. Do not apply to unrelated backend work or ordinary prose editing.
---

# Exceptional UX

Make the next useful action obvious. Make the experience feel deliberate, calm, fast, and beautifully composed. Treat usability and visual craft as joint requirements.

## Design contract

- Design around the user's job, decisions, and work frequency. Avoid turning the database schema or feature inventory into navigation.
- Use whitespace, alignment, typography, and selective dividers before adding a container. Do not default to a card around every heading, field, metric, or section.
- Avoid decorative box-in-box layouts. Permit nested surfaces only for a real interaction or semantic boundary, such as an attachment preview inside a message. Remove any surface whose deletion preserves meaning and interaction.
- Keep copy short without hiding necessary context, accessibility labels, financial details, clinical meaning, or consequences. Preserve the information required to decide correctly.
- Create a recognizable visual direction appropriate to the product. Avoid generic dashboard scaffolds, gratuitous gradients, floating pills, oversized welcome banners, and grids of irrelevant metrics.
- Preserve useful density for expert work. A clean interface can contain a substantial table; do not force users to scroll through large cards to compare records.
- Honor established brand tokens and interaction conventions unless a redesign is requested. Improve them intentionally when authorized.

## 1. Understand enough to act

Inspect available screens, code, requirements, design system, and representative data before inventing a new pattern. Use connected sources only when relevant and authorized. If evidence is unavailable, state a small assumption and proceed.

Identify, usually internally:

1. Primary user and context: novice or expert, frequency, device, interruptions.
2. Main job and observable success condition.
3. Most frequent workflows and most consequential mistakes.
4. Necessary objects, statuses, permissions, and data relationships.
5. Existing constraints and the requested deliverable.

Ask only when a missing answer materially changes the design. Do not make a questionnaire or a design workshop a prerequisite for progress. Do not claim user research was conducted when reasoning from assumptions.

## 2. Choose the workflow and screen structure

Start with the highest-frequency meaningful task. Model its entry, decision, action, feedback, and return path. Preserve the user's location, filters, selections, and unsaved work when navigating away and back where appropriate.

For each screen, establish:

- One dominant purpose and a clear title naming the work.
- The information needed for the current decision, in priority order.
- A dominant next action where the task calls for one; keep legitimate peer actions equivalent.
- A clear way back and an explicit result after the action.

Choose the layout from the task instead of using the same dashboard for every application:

| Task | Starting structure |
| --- | --- |
| Compare and process many records | Table or list with a compact toolbar and contextual actions |
| Review a queue item without losing place | List and detail split view; stacked navigation on narrow screens |
| Understand or edit one object | Clear header, unboxed sections, optional focused secondary pane |
| Enter related information | Single-column form with semantic groups; columns only for short related fields |
| Complete a complex, ordered process | Steps with saved progress; retain a single page when it is faster |
| Monitor and decide | Prioritized exceptions, meaningful trends, and drill-through to work |
| Compose, draw, or converse | A focused workspace with nearby tools and restrained surrounding chrome |

Use cards for independently actionable entities, spatial browsing, or distinct previews. Use tabs for peer views of the same context; use navigation for different destinations. Avoid excessive drawers, modal stacks, and tabs within tabs. Give long or multi-step work a stable destination.

Read [patterns.md](references/patterns.md) when choosing a layout, simplifying a screen, or reviewing copy.

## 3. Set a deliberate visual direction

Choose a small set of explicit decisions before polishing: typography, density, spacing rhythm, surface treatment, accent behavior, icon style, and one coherent signature detail. Explain the direction in one sentence when useful; do not burden the user with an essay.

- Establish a strong hierarchy between page title, section labels, body content, and metadata. Avoid making everything the same size and weight.
- Use a consistent spacing scale, aligned edges, purposeful line lengths, and optical balance. Give related items proximity; give unrelated sections breathing room.
- Use a restrained palette with clear text contrast and stable status semantics. Never rely on color alone.
- Use borders, shadows, and backgrounds only where they communicate grouping, affordance, focus, or depth. Avoid shadowing every surface and rounding every element into a pill.
- Make tables and forms look as considered as headers. Align numbers, expose units, distinguish missing values from zero, and keep critical identifiers readable.
- Use icons consistently. Label unfamiliar or consequential actions; provide accessible names for icon-only controls.
- Use motion for feedback, continuity, or orientation. Respect reduced-motion preferences.
- Use imagery only when it helps the task or identity. Do not generate screenshots of working controls as a substitute for usable UI.

Polish through proportion, composition, and details. Do not confuse visual novelty with an improved workflow.

## 4. Write the minimum useful interface copy

Make headings identify content and buttons name actions and objects: “Create campaign,” “Save changes,” “Review invoice.” Avoid vague “Continue” when the next action is consequential.

- Default to a title without a subtitle. Add one short sentence only when it answers a real uncertainty.
- Remove welcome paragraphs, repeated headings, feature descriptions, and prose explaining obvious controls.
- Place help next to the relevant decision. Put optional explanations in accessible disclosure, never essential consent or consequences.
- Prefer visible labels over placeholder-only fields. Show required format and examples only where needed.
- Write errors as the problem plus a recovery action. Keep successful feedback brief and specific.
- Use the user's vocabulary consistently; avoid internal system names, jargon, and promotional language in work surfaces.
- Do not shorten meaningful terms until the interface becomes cryptic.

## 5. Build the experience, including its edges

Use the appropriate delivery tools and existing project stack. Follow required Sites, Figma, or other implementation workflows; this skill governs design decisions, not deployment or tool permissions.

For implementation requests, produce working UI and interactions within the authorized scope. For design-only requests, produce a concrete visual or sufficiently specific screen design rather than generic advice. Do not stop at a style guide when the user requested an application.

Cover relevant states: initial, loading, empty, populated, selected, validation failure, service error, success, read-only, and permission restricted. Use synthetic data unless real data use is explicitly authorized. Represent realistic long names, large values, multiple currencies when required, and imperfect content.

- Provide keyboard access, visible focus, semantic controls, accessible labels, readable contrast, and comfortable touch targets. Target WCAG 2.2 AA; verify the criteria that can be tested rather than asserting compliance from appearance.
- Adapt the workflow to narrow screens. Prioritize columns or use a suitable list/detail pattern; retain horizontal scrolling when comparison genuinely requires it. Do not simply shrink the desktop layout.
- Preserve input on failures. Offer recovery, cancellation, and undo where appropriate. Explain irreversible consequences before commitment.
- Make search, filters, sort, pagination, selection, and bulk actions coherent when relevant. Keep important active filters visible.
- Never imply mocked controls are connected to live services. Label prototype limitations in the delivery note, not repeatedly inside the product.

## 6. Inspect, subtract, and refine

Inspect the actual rendered output at representative desktop and mobile widths when tools permit. Exercise the main workflow, keyboard path, and meaningful failure state when feasible. Review the visual hierarchy with realistic content, not only empty or idealized examples.

Perform these checks before delivery:

1. **Orientation:** Can a new user identify where they are, what matters, and what to do next without reading a paragraph?
2. **Task continuity:** Can the user finish the core job and return without losing context?
3. **Container removal:** Remove unnecessary backgrounds, borders, shadows, and nested panels. Retain boundaries that carry meaning.
4. **Copy deletion:** Delete repeated or self-evident text. Move optional instruction to its point of need.
5. **Visual craft:** Check hierarchy, alignment, spacing, density, typography, consistency, and the chosen visual direction.
6. **Interaction integrity:** Check behavior, feedback, errors, focus, responsive layout, long content, and permission states.

Fix material failures and inspect again. Do not award arbitrary “10/10” ratings, fabricate usability results, or claim inspection that did not happen. If a tool limitation prevents verification, state the specific gap briefly.

## Delivery

Lead with the usable result or design. Briefly explain the most consequential workflow and layout decisions, what was verified, and any material limitation. Include a preview or artifact link when available. Keep the explanation as concise as the interface; avoid a lengthy UX manifesto.
