# AGENTS.md: classroom-ds

Rules for AI agents working in this package. The repository's root `AGENTS.md` is about Droppy: its component, MDX and brand rules do not apply here.

## Using the system

1. Look the token up in `tokens/catalog.json`. Choose by `description`, then copy the `tailwind` class, or the `css` value where there is no class.
2. Never write a raw color, size, radius, shadow or font. Never use a `--cds-primitive-*` variable in a component.
3. Interactive colors come in states: `rest`, `hover`, `pressed`. If a state is missing, that state has no fill or does not change. Do not make one up.
4. Set text with one `type-*` class. Do not build a style from separate size and weight classes.
5. If no token fits, stop and say so. Do not pick the nearest-looking one.

Tailwind's own colors, shadows, radii and text sizes are switched off, so `bg-blue-500`, `text-white` and `shadow-2xl` produce nothing. When you bring in shadcn/ui code, replace those classes.

## Design rules a token cannot hold

- One `action.primary` button on a screen.
- Color never carries meaning alone. An error has words, and a favorite star has an outline.
- Anything pressable is at least `size.target.min`, even when it looks smaller.
- Remove movement when the student asks for reduced motion.
- `border.divider` is decoration. A control's edge uses `border.control`.

## Changing a token

1. Edit `tokens/primitive.json`, `tokens/semantic.json` or `tokens/shadcn.map.json`.
2. Run `pnpm build:tokens`, then `pnpm check` and `pnpm test`.
3. Commit the generated files with the change. Never edit these by hand: `src/styles/tokens.css`, `src/styles/theme.css`, `tokens/catalog.json`, `preview.html`.

`tokens/README.md` explains names, new tokens and adding the dark theme.
