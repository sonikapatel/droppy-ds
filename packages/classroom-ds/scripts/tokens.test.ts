import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { compile } from 'tailwindcss'
import { buildFiles } from './build.ts'
import { cssVar, isPrimitive, loadTokens, readJson, referenceOf, root, toCss } from './tokens.ts'

const tokens = loadTokens()
const all = [...tokens.values()]
const semantic = all.filter((token) => !isPrimitive(token))
const read = (path: string) => readFileSync(new URL(path, root), 'utf8')
const get = (name: string) => {
  const token = tokens.get(name)
  assert.ok(token, `${name} does not exist`)
  return token
}

test('every token has a type and a description', () => {
  const missing = all.filter((token) => !token.type || !token.description)
  assert.deepEqual(missing, [])
})

test('names are lowercase words, and semantic names never describe a look', () => {
  const looks = /\b(blue|red|green|yellow|orange|pink|teal|violet|gray|grey|neutral|white|black)\b/
  assert.deepEqual(
    all.filter((t) => !/^[a-z0-9]+([.-][a-z0-9]+)*$/.test(t.name)),
    []
  )
  assert.deepEqual(
    semantic.filter((t) => looks.test(t.name)),
    []
  )
})

test('primitives hold values, and semantic colors only point at primitives', () => {
  assert.deepEqual(
    all.filter((t) => isPrimitive(t) && JSON.stringify(t.raw).includes('{cds.')),
    []
  )
  for (const token of semantic) {
    if (token.type === 'color') {
      assert.match(referenceOf(token.raw) ?? '', /^primitive\.color\./, token.name)
    } else if (token.type === 'shadow') {
      const { color } = token.raw as { color: unknown }
      assert.match(referenceOf(color) ?? '', /^primitive\.color\./, token.name)
    }
  }
})

test('every primitive is used', () => {
  const sources = read('tokens/semantic.json') + read('scripts/build.ts')
  const unused = all.filter(
    (t) =>
      isPrimitive(t) && !sources.includes(`{cds.${t.name}}`) && !sources.includes(`'${t.name}'`)
  )
  assert.deepEqual(
    unused.map((t) => t.name),
    []
  )
})

test('every prototype token has a replacement with the same value', () => {
  const rows: { from: string; value: string; to: string }[] =
    readJson('tokens/migration.json').tokens
  for (const { from, value, to } of rows) {
    const token = get(to)
    const now = from.endsWith('-tracking')
      ? toCss('dimension', (token.value as { letterSpacing: unknown }).letterSpacing)
      : toCss(token.type, token.value)
    assert.equal(now.toLowerCase(), value.toLowerCase(), `${from} -> ${to}`)
  }
})

/* Contrast, WCAG 2.2 AA. */

const hex = (name: string) => {
  const { hex, alpha } = get(name).value as { hex: string; alpha: number }
  assert.equal(alpha, 1, `${name} is see-through, so its contrast depends on what is behind it`)
  return hex
}
const luminance = (color: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(color.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(hex(a)), luminance(hex(b))].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const LIGHT = ['surface.page', 'surface.page-edge', 'surface.raised']
const ITEMS = ['item.default.hover', 'item.default.pressed', 'item.current.pressed']
const PRIMARY = ['action.primary.rest', 'action.primary.hover', 'action.primary.pressed']
const FRONTS = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `category.${n}.front`)

const PAIRS: [ratio: number, foreground: string, backgrounds: string[]][] = [
  [4.5, 'text.primary', [...LIGHT, ...ITEMS, ...FRONTS, 'surface.added']],
  // Not on item.current.pressed, where it falls to 3.8:1. Current items use primary text only.
  [
    4.5,
    'text.secondary',
    [...LIGHT, 'item.default.hover', 'item.default.pressed', 'surface.added'],
  ],
  [4.5, 'text.error', ['surface.raised']],
  [4.5, 'text.on-inverse', ['surface.inverse']],
  [
    4.5,
    'action.on-primary.rest',
    [...PRIMARY, 'action.outline-fill.hover', 'action.outline-fill.pressed'],
  ],
  [4.5, 'action.ink.rest', [...LIGHT, 'action.quiet.hover']],
  [4.5, 'action.ink.pressed', ['action.quiet.pressed']],
  [4.5, 'action.inverse-ink.rest', ['surface.inverse']],
  [3, 'border.control', LIGHT],
  [3, 'border.selected', LIGHT],
  [3, 'border.error', ['surface.raised']],
  [3, 'action.outline.rest', LIGHT],
  [3, 'focus.ring', [...LIGHT, ...ITEMS]],
  [3, 'focus.ring-on-inverse', ['surface.inverse']],
]

for (const [ratio, foreground, backgrounds] of PAIRS) {
  test(`${foreground} reaches ${ratio}:1`, () => {
    const low = backgrounds
      .map((name) => ({ name, ratio: contrast(`color.${foreground}`, `color.${name}`) }))
      .filter((pair) => pair.ratio < ratio)
    assert.deepEqual(low, [])
  })
}

/* Generated files. */

test('generated files match the token source', () => {
  for (const [path, content] of Object.entries(buildFiles())) {
    assert.ok(read(path) === content, `${path} is out of date: run "pnpm build:tokens"`)
  }
  const css = read('src/styles/tokens.css')
  for (const token of all) assert.ok(css.includes(`  ${cssVar(token.name)}:`), token.name)
})

test('Tailwind builds every class in the catalog, and nothing off-system', async () => {
  const theme = read('src/styles/theme.css')
  const { build } = await compile(`@import 'tailwindcss';\n${theme}`, {
    loadStylesheet: async () => ({
      path: '',
      base: '',
      content: readFileSync(new URL(import.meta.resolve('tailwindcss/index.css')), 'utf8'),
    }),
  })
  const makes = (name: string) => {
    const before = build([])
    return build([name]) !== before
  }

  const { tokens: catalog } = readJson('tokens/catalog.json')
  const classes = catalog.flatMap((token: { tailwind: string[] }) =>
    token.tailwind.map((name) => (name.endsWith(':') ? `${name}flex` : name))
  )
  assert.deepEqual(
    classes.filter((name: string) => !makes(name)),
    []
  )

  const shadcn = ['bg-primary', 'text-muted-foreground', 'border-input', 'ring-ring', 'bg-popover']
  assert.deepEqual(
    shadcn.filter((name) => !makes(name)),
    []
  )

  const offSystem = [
    'bg-blue-500',
    'text-white',
    'shadow-2xl',
    'rounded-3xl',
    'text-9xl',
    'xl:grid',
  ]
  assert.deepEqual(offSystem.filter(makes), [])

  // Every variable the theme uses must exist.
  const defined = `${read('src/styles/tokens.css')}\n${theme}`
  const used = [...theme.matchAll(/var\((--[\w-]+)\)/g)].map((match) => match[1])
  assert.deepEqual(
    used.filter((name) => !defined.includes(`${name}:`)),
    []
  )
})
