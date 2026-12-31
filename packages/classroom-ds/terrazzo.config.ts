import { defineConfig } from '@terrazzo/parser'
import css from '@terrazzo/plugin-css'

// To add dark: create tokens/dark.json, list it as a `dark` context in
// tokens/resolver.json, and add a second permutation here. No token is renamed.
export default defineConfig(
  {
    tokens: ['./tokens/resolver.json'],
    outDir: './src/styles/',
    plugins: [
      css({
        filename: 'tokens.css',
        legacyHex: false,
        permutations: [
          {
            input: { theme: 'light' },
            prepare: (c) => `:root {\n  color-scheme: light;\n${c}\n}`,
          },
        ],
      }),
    ],
  },
  { cwd: new URL(import.meta.url) }
)
