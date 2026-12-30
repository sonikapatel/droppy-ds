import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'

import { Progress } from './Progress'

const meta = preview.meta({
  component: Progress,
  tags: ['ai-generated'],
  args: { label: 'Preparing your order', value: 40 },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar', { name: 'Preparing your order' })).toHaveAttribute(
      'aria-valuenow',
      '40'
    )
  },
})

export const WithValue = meta.story({
  args: { showValue: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('40%')).toBeVisible()
  },
})

export const Complete = meta.story({
  args: { label: 'Order delivered', value: 100, showValue: true },
})

/** For a wait whose length isn't known. */
export const Indeterminate = meta.story({
  args: { label: 'Finding a courier', value: null },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow')
  },
})
