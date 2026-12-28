# Practical design patterns

## Simplify by replacing the structure

| Common problem | Better starting point | Keep the exception when |
| --- | --- | --- |
| Page card containing section cards containing field cards | A page canvas, section headings, aligned fields, and a few dividers | A nested preview or editor has independent interaction |
| Four large metric cards above the work queue | A compact summary line and a prioritized queue | Monitoring those metrics is the primary job |
| Every record is a spacious card | A scannable table or compact list | Visual comparison or varied preview content makes cards useful |
| A paragraph explains the screen | A specific title, clear labels, and help beside the hard decision | Essential context cannot be conveyed by labels |
| Many equally prominent actions | One primary action with secondary or contextual actions | The task genuinely presents equivalent choices |
| A form is split into steps to look simple | One grouped form with good defaults | Steps reflect dependencies, meaningful stages, or substantial complexity |
| Settings are in a large modal | A stable settings page with sections | The change is small and benefits from staying in context |
| Important actions appear only on hover | Persistent or clearly discoverable actions with keyboard support | Optional accelerators supplement an accessible primary path |

## Make common workflows concrete

### Queue and review

Start with the queue, not a welcome dashboard. Show the identifiers, status, age, and deciding facts. Provide search and the filters users actually need. Open details beside the queue on wide screens when it improves throughput. Keep the selection and scroll position after resolution. Make the next item available without forcing automatic navigation that obscures feedback.

### Detail and edit

Put the object name, meaningful status, and primary action in the header. Arrange information in the order users need it. Use a secondary pane only for truly secondary context. Use explicit editing or well-signaled inline editing consistently; preserve draft values on failure. Keep a clear save model.

### Dashboard

Name the decisions the dashboard supports. Choose measures with a baseline, time range, and drill-through destination. Give exceptions and actionable changes priority over decorative totals. Use charts only when comparison or trend is clearer visually. Avoid making every metric a separate card or every section a different chart type.

### Onboarding

Collect the minimum needed to reach first value. Explain sensitive or surprising requests at the point of entry. Use sensible defaults and defer optional configuration. Allow resumption for substantial work. Do not manufacture extra steps to display progress.

### High-consequence review

Keep the source, relevant evidence, uncertainty, and action visible together. Distinguish machine-generated suggestions from verified facts. Make amounts, currency codes, dates, and affected records explicit when ambiguity could change a decision. Use a focused confirmation for consequential actions, not repetitive confirmations for routine reversible edits.

## Copy examples

| Avoid | Prefer |
| --- | --- |
| Welcome to your comprehensive campaign management dashboard | Campaigns |
| Use the filters below to narrow down the results displayed in this table | A visible filter toolbar |
| Submit | Send invitation / Save changes / Create campaign |
| No data available | No campaigns yet. Create campaign. |
| Something went wrong | Changes weren’t saved. Try again. |
| Successfully completed the operation | Invitation sent |
| Configure your organization's user permission settings | Team access |

Adapt copy to what the system actually knows. Never promise that work was saved or sent unless it was.

## Resolve competing goals

- Reduce clutter by ordering and grouping information before hiding it.
- Preserve visible labels and critical values even when shortening copy.
- Favor familiarity for core interactions; express identity through composition and craft.
- Preserve useful density for expert tasks and provide more guidance for unfamiliar decisions.
- Use progressive disclosure for rare details; keep frequent actions and essential consequences visible.
- Preserve established conventions when the user needs a focused improvement rather than a full redesign.
