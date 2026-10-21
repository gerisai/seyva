# Styling

Tailwind v4, configured CSS-first in `src/app/globals.css` (there is no `tailwind.config.js`). The `@theme` block at the bottom adds:

- `--breakpoint-xs: 20rem` → the `xs:` prefix. Responsive classes are written mobile-up as `xs: sm: md: lg: xl:`, typically stacked one per line.

## Brand colors

Defined as CSS variables in `:root` and exposed through **hand-written classes** (not Tailwind theme colors):

| Name   | Classes                      | Program      |
|--------|------------------------------|--------------|
| green  | `bg-green`, `text-green`     | Salud        |
| orange | `bg-orange`, `text-orange`   | Educación    |
| purple | `bg-purple`, `text-purple`   | Vivienda     |
| pink   | `bg-pink`, `text-pink`       | Alimentación |
| blue   | `bg-blue`, `text-blue`, `primary-button` | primary actions |
| gray   | `bg-gray`, `bg-light-gray`, `text-gray` | backgrounds / body text |

Because these are plain CSS classes, composing them dynamically works (e.g. `` `bg-${program.color}` `` in `programs/[name]/page.js`, with `color` coming from `constants.js`). This does **not** work for real Tailwind utilities — Tailwind only generates classes it finds as complete strings in source. If you add a new color, add both the variable and the `.bg-*`/`.text-*` classes in `globals.css`.

## Other custom classes

`primary-button` (blue button with hover invert), `mirror-y`, `required-label`, `no-scrollbar`.

## Component pattern

Components accept an `additionalClasses` (or similar) string prop that is appended to their base classes; overrides often use `!` important (e.g. `!text-xl`). Dark mode is intentionally disabled.

Fonts: Roboto (`--font-roboto`) and Inter (`--font-inter`) via `next/font/google` in `layout.js`.
