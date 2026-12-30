import preview from '../../../.storybook/preview'
import { expect, waitFor } from 'storybook/test'

import { Spinner } from './Spinner'

const meta = preview.meta({
  component: Spinner,
  tags: ['ai-generated'],
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    const spinner = canvas.getByRole('status', { name: 'Loading' })
    // It stays invisible for a moment, then fades in.
    await waitFor(() => expect(spinner).toBeVisible(), { timeout: 2000 })
  },
})

export const CustomLabel = meta.story({
  args: { label: 'Loading restaurants' },
  play: async ({ canvas }) => {
    const spinner = canvas.getByRole('status', { name: 'Loading restaurants' })
    // It stays invisible for a moment, then fades in.
    await waitFor(() => expect(spinner).toBeVisible(), { timeout: 2000 })
  },
})
