import preview from '../../../.storybook/preview'
import { Badge } from './Badge'

const meta = preview.meta({
  component: Badge,
  tags: ['ai-generated'],
})

export const Neutral = meta.story({ args: { text: 'Closed' } })

export const Positive = meta.story({ args: { text: 'New', variant: 'positive' } })
