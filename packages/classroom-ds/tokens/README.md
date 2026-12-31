# Tokens

## Two layers

- **Primitive** (`primitive.json`): raw values, such as `primitive.color.blue.600`. Only semantic tokens point at them.
- **Semantic** (`semantic.json`): what a value is for, such as `color.action.primary.rest`. Everything else uses these.

A third layer, one set per component, waits until a component needs a value that no role covers.

## Names

`category.concept.role.state`, leaving out the parts a token does not need.

| Name                        | Category | Concept | Role    | State |
| --------------------------- | -------- | ------- | ------- | ----- |
| `color.action.primary.rest` | color    | action  | primary | rest  |
| `color.text.secondary`      | color    | text    |         |       |
| `space.inset.md`            | space    | inset   | md      |       |

The CSS variable is the same name with dashes and a prefix: `--cds-color-action-primary-rest`.

## Choosing a color

| You are coloring                   | Use                                                                 |
| ---------------------------------- | ------------------------------------------------------------------- |
| The one main button                | `action.primary` with `action.on-primary`                           |
| An outlined button                 | `action.outline`, `action.ink`, then `action.outline-fill` on hover |
| A text or icon button              | `action.ink`, then `action.quiet` behind it                         |
| An app, folder or row              | `item.default`                                                      |
| The page or tool the student is on | `item.current`                                                      |
| A message or tooltip               | `surface.inverse`, `text.on-inverse`, `action.inverse-*`            |
| A class folder                     | `category.1` to `category.8`                                        |

`category` slots are numbered because a class can have any color. The subject in each description is only the default.

## Adding a token

1. Check `catalog.json` for one with the same job.
2. Add it to `semantic.json` with a `$description` that says when to use it. Point it at a primitive, and add the primitive only if the value is new.
3. If text or an edge uses it, add the pair to the contrast list in `scripts/tokens.test.ts`.

## Adding the dark theme

1. Create `dark.json` with new values for the semantic colors that change. Keep the names.
2. List it as a `dark` context in `resolver.json`.
3. Add a second permutation in `terrazzo.config.ts`.
4. Make `scripts/tokens.ts` load both themes, so the catalog and the contrast tests cover them.

## Where the values came from

The prototype declared 120 tokens. Many held the same value for the same job, so they became fewer. `migration.json` lists each old name with its replacement, and a test checks that the values are equal.

These were in the prototype's rendered pages but had no token, so they were measured and added: class folder colors, shadows, control and icon sizes, motion, breakpoints, the outlined button's hover fill, and the text button's pressed text color.

Still open:

- Prototype headings render smaller than their tokens in short windows. The tokens keep the declared sizes.
- `shadow.floating` and `shadow.dropdown` are nearly the same.
- The prototype has no disabled, success or warning color, so there is no token for them.
