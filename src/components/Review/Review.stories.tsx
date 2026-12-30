import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'

import { Review } from './Review'

const meta = preview.meta({
  component: Review,
  tags: ['ai-generated'],
})

export const Excellent = meta.story({ args: { rating: 5 } })

export const VeryGood = meta.story({
  args: { rating: 4.5 },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('★ 4.5 Very good')).toBeVisible()
  },
})

export const Adequate = meta.story({ args: { rating: 3 } })

export const VeryPoor = meta.story({ args: { rating: 1.2 } })

export const NoReviews = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No reviews yet')).toBeVisible()
  },
})
