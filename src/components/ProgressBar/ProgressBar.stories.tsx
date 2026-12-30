import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'

import { ProgressBar } from './ProgressBar'

const meta = preview.meta({
  component: ProgressBar,
  tags: ['ai-generated'],
  args: { label: 'Checkout progress', value: 2, max: 4 },
})

export const CheckoutStepProgress = meta.story()

export const Empty = meta.story({ args: { value: 0 } })

export const Complete = meta.story({ args: { value: 4 } })

/** A value past the end is held at `max`. */
export const ValueAboveMaximumIsClamped = meta.story({
  args: { value: 9 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar', { name: 'Checkout progress' })).toHaveAttribute(
      'aria-valuenow',
      '4'
    )
  },
})
