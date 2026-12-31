# Classroom design system

The design system for the classroom dashboard: the student launcher first, other screens after it. It is its own package. It shares this repository's token build (Terrazzo), but none of Droppy's tokens or components.

| Stage                         | Status                          |
| ----------------------------- | ------------------------------- |
| 1. Tokens                     | Done, light theme               |
| 2. shadcn/ui components       | Not started: decisions are open |
| 3. Patterns, such as the dock | Not started                     |

Open `preview.html` in a browser to see every token.

## Commands

```bash
pnpm --filter classroom-ds build:tokens
```

```bash
pnpm --filter classroom-ds check && pnpm --filter classroom-ds test
```

## Use it

```css
@import 'tailwindcss';
@import 'classroom-ds/tokens.css';
@import 'classroom-ds/theme.css';
```

Load Red Hat Display (800) and Red Hat Text (400 and 600) yourself. The package does not ship fonts.
