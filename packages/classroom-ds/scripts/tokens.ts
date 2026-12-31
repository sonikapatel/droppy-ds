import { readFileSync } from 'node:fs'

/** Reads the token source files and resolves references, for the build and the tests. */

export type Token = {
  /** Dotted name without the `cds` prefix, e.g. `color.action.primary.rest`. */
  name: string
  type: string
  description: string | undefined
  /** `$value` as written, references included. */
  raw: unknown
  /** `$value` with every reference followed. */
  value: unknown
}

type Group = { [key: string]: unknown; $type?: string; $value?: unknown; $description?: string }

export const root = new URL('../', import.meta.url)
export const readJson = (path: string) => JSON.parse(readFileSync(new URL(path, root), 'utf8'))

const PREFIX = 'cds.'
const REFERENCE = /^\{(.+)\}$/

const walk = (group: Group, path: string[], type: string | undefined, out: Token[]) => {
  const inherited = group.$type ?? type
  if ('$value' in group) {
    out.push({
      name: path.join('.'),
      type: inherited ?? '',
      description: group.$description,
      raw: group.$value,
      value: undefined,
    })
    return
  }
  for (const [key, child] of Object.entries(group)) {
    if (!key.startsWith('$')) walk(child as Group, [...path, key], inherited, out)
  }
}

export const referenceOf = (raw: unknown): string | undefined =>
  typeof raw === 'string' ? raw.match(REFERENCE)?.[1].replace(PREFIX, '') : undefined

export const loadTokens = (): Map<string, Token> => {
  const list: Token[] = []
  for (const file of ['primitive', 'semantic']) {
    walk(readJson(`tokens/${file}.json`).cds, [], undefined, list)
  }
  const tokens = new Map(list.map((token) => [token.name, token]))

  const resolve = (raw: unknown): unknown => {
    const target = referenceOf(raw)
    if (target) {
      const token = tokens.get(target)
      if (!token) throw new Error(`Unknown token {${PREFIX}${target}}`)
      return resolve(token.raw)
    }
    if (Array.isArray(raw)) return raw.map(resolve)
    if (raw && typeof raw === 'object') {
      return Object.fromEntries(Object.entries(raw).map(([key, value]) => [key, resolve(value)]))
    }
    return raw
  }
  for (const token of list) token.value = resolve(token.raw)
  return tokens
}

export const isPrimitive = (token: Token) => token.name.startsWith('primitive.')
export const cssVar = (name: string) => `--cds-${name.replaceAll('.', '-')}`

type Color = { hex: string; alpha: number }
type Dimension = { value: number; unit: string }

/** A resolved value as short, readable CSS. */
export const toCss = (type: string, value: unknown): string => {
  switch (type) {
    case 'color': {
      const { hex, alpha } = value as Color
      if (alpha === 1) return hex
      const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
      return `rgb(${channels.join(' ')} / ${alpha})`
    }
    case 'dimension':
    case 'duration': {
      const { value: amount, unit } = value as Dimension
      return `${amount}${unit}`
    }
    case 'cubicBezier':
      return `cubic-bezier(${(value as number[]).join(', ')})`
    case 'fontFamily':
      return (value as string[]).map((f) => (/\s/.test(f) ? `"${f}"` : f)).join(', ')
    case 'typography': {
      const v = value as Record<string, unknown>
      const size = toCss('dimension', v.fontSize)
      return `${v.fontWeight} ${size}/${v.lineHeight} ${toCss('fontFamily', v.fontFamily)}`
    }
    case 'shadow': {
      const v = value as Record<string, unknown>
      const lengths = ['offsetX', 'offsetY', 'blur', 'spread'].map((k) => toCss('dimension', v[k]))
      return `${lengths.join(' ')} ${toCss('color', v.color)}`
    }
    default:
      return String(value)
  }
}
