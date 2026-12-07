# PAPLens design language

PAPLens is read in two places: a clinician's office, where it has to look like a
medical instrument, and a bedroom at 7am, where it has to be readable by someone
who has not had coffee. This document defines the visual system that serves both.

The system has a name: **Clinical Calm**.

## Principles

1. **The data is the interface.** Chrome recedes. Borders are hairlines, surfaces
   are flat, and nothing competes with a number for attention.
2. **Color means something clinical or it does not appear.** Green, amber and red
   mark a value's position against a clinical range. They are never used to
   decorate a heading, a card edge, or a button.
3. **Group with space and rules, not with boxes.** A page of equally weighted
   bordered cards has no hierarchy. Related things sit close together; unrelated
   things are separated by space, then by a hairline, and only then by a surface.
4. **Numbers get a typographic system.** Every figure is tabular, aligned on its
   decimal, and paired with a unit set smaller and lighter than the value.
5. **Two weights, one accent.** The type system uses 400 and 600 with a 500 for
   labels. The accent is a petrol blue in light mode and a softer blue in dark mode, reserved for interaction.
6. **Both themes are first-class.** Every rule resolves through a token. No
   component hardcodes a color.

## Tokens

All tokens live in `src/renderer/styles.css`. Dark tokens live in `:root`; light tokens
are applied by `body.light-mode`. New installations start in light mode. A saved
theme preference takes precedence. Use the semantic token, not the raw ramp.

### Neutrals

Light mode pairs cool paper surfaces with slate text and a petrol-blue interactive
accent. Dark mode uses graphite surfaces. Clinical status colors remain reserved
for measurements in both themes.

| Token              | Role                                               |
| ------------------ | -------------------------------------------------- |
| `--bg`             | Page background, one step back from a card         |
| `--card`           | The default surface for content                    |
| `--surface`        | Inset wells inside a card (metric groups, footers) |
| `--surface-raised` | Popovers, tooltips, menus                          |
| `--text`           | Primary text and all figures                       |
| `--text-2`         | Secondary prose                                    |
| `--muted`          | Labels, units, axis text                           |
| `--border`         | The hairline. Default separator between anything   |
| `--border-strong`  | Hover and focus edges, modal edges                 |

### Accent

`--accent` is the only interactive color: the active nav item, the primary
button, focus rings, selected states, links. `--accent-on` is the text color
that sits on an accent fill. `--accent-soft` is a low-alpha tint for selected
backgrounds.

Do not use the accent for a chart series, a heading, a card border, or an icon
that is not interactive.

### Clinical status

| Token     | Meaning                                           |
| --------- | ------------------------------------------------- |
| `--ok`    | Value is inside the clinical target range         |
| `--watch` | Value is outside target but not clinically urgent |
| `--alert` | Value crosses a clinical threshold                |

Each has a `-soft` fill variant. A status color applies to a value, a badge that
labels a value, or a rule beside a flagged row. It never applies to a container
that holds a mix of values.

The AHI calendar uses a separate four-step severity ramp (`--sev-1` through
`--sev-4`) because it encodes an ordered scale, not a pass/fail state.

### Charts

Chart colors come from `src/renderer/charts/chartTheme.js`, never from a
component. `seriesPalette(theme)` returns the per-theme series hues; the named
keys (`blue`, `clay`, `sage`, `plum`, `ochre`, `teal`, `slate`) are stable, so
the same metric keeps the same color in every chart.

The series palette is desaturated on purpose. A chart of five fully saturated
hues reads as decoration; a chart of five muted hues reads as measurement. Grid
lines sit at roughly 6% contrast against the surface — present when you look for
them, invisible when you are reading the line.

### Type

Base is 16px. The scale is deliberately short.

| Token         | Size | Use                       |
| ------------- | ---- | ------------------------- |
| `--text-2xs`  | 11px | Units, micro-labels       |
| `--text-xs`   | 12px | Secondary labels, legends |
| `--text-sm`   | 13px | Table cells, dense body   |
| `--text-base` | 14px | Body                      |
| `--text-md`   | 16px | Section headings          |
| `--text-lg`   | 20px | Page title                |
| `--text-xl`   | 28px | Display figure            |
| `--text-2xl`  | 40px | Hero figure               |

Weights: 400 body, 500 labels, 600 headings and figures. Nothing is bolder than 600. Uppercase is reserved for micro-labels at `--text-2xs` with `0.07em`
tracking, and never for a heading.

### Space, radius, elevation

Space is a 4px scale, `--space-1` (4px) through `--space-9` (48px).

Radii are 6, 9, 14 and 20px. Controls use the smaller values; panels and empty
states use the larger values. Use `--radius-full` for avatars and status dots.

Elevation has three levels and inline cards use none. A card is distinguished by
its border and its background, not by a shadow. `--elev-1` is for popovers,
`--elev-2` for modals.

### Motion

State transitions run 120ms ease-out. Layout does not animate. Everything is
suppressed under `prefers-reduced-motion`.

## Component rules

**Cards.** One border, one background, no shadow, no hover lift, no colored
edge. A card that needs emphasis gets a heavier heading, not a glow.

**Headings.** Page titles use 28px with a short explanatory subtitle. A section heading is `--text-md` at weight 600 in `--text`. It
carries no bullet, no dot, no accent bar, and no eyebrow line above it.

**Buttons.** Flat fills only. The primary button is an accent fill; the secondary
is a card surface with a border. No gradients, no shadows, no translate on hover.

**Metrics.** Value in `--text` at weight 600 with tabular figures; unit in
`--muted` at `--text-2xs`; label in `--muted` at `--text-xs`. The status color
goes on the value, not on the label or the container.

**Tables.** Hairline row rules, no zebra striping, no row borders on the sides.
Numeric columns are right-aligned and tabular.

**Tooltips and popovers.** `--surface-raised`, `--border-strong`, `--elev-1`,
`--radius-md`. One style for all of them.

## When adding a component

1. Resolve every color through a token. If the token you want does not exist,
   add it to both themes before you use it.
2. Route chart styling through `chartTheme.js`.
3. Check the result in both themes and in the printed report before you call it
   done.

## Workspace layout

The desktop shell uses a 236px sidebar and a 76px toolbar. The sidebar keeps the
active profile visible, groups the three clinical views, and offers an import
action with a short explanation. The overview separates therapy stability,
nightly metrics, and historical charts. Date controls include their units.

At 1350px and below, the overview panels stack. At 900px and below, navigation
becomes a horizontal row. At 620px and below, toolbar actions and date controls
stack. Profile selection uses a two-column welcome screen on desktop and a
single column on smaller screens. Empty date ranges and profiles without data
show a next action instead of blank charts.

## Visual references and credits

The following references were selected from the local **ui-catalogue** library.
They informed visual hierarchy, calm healthcare surfaces, and action grouping.
PAPLens uses its own implementation and existing brand assets; no reference
images are bundled in the app. Video posters represent a still frame only.

- [AI Medical Imaging Diagnostic Interface](https://x.com/mikun_ux/status/2060262366592311560)
  by **mikun**: measurement hierarchy, restrained chrome, and readable dark surfaces.
- [Mental Wellbeing Feature Cards](https://x.com/madebyvishesh/status/2011497917761405379)
  by **vishesh**: calm blue tones, short explanations, and generous spacing.
- [Quick Actions Menu with Background Blur](https://x.com/sonia_axion/status/2123584148648399175)
  by **Sonia Tkachuk**: grouped actions and rounded control surfaces, reviewed from its poster.
