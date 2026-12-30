import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'

import { TopBanner } from './TopBanner'

// Inline, so the story never depends on an image host.
const photoUrl = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="240"><rect width="1200" height="240" fill="#3b2a20"/><circle cx="950" cy="120" r="180" fill="#5a3a26"/></svg>'
)}`

const meta = preview.meta({
  component: TopBanner,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  args: { title: 'Burger Kingdom' },
})

export const Default = meta.story()

export const WithPhoto = meta.story({ args: { photoUrl } })

export const DeeperHeadingLevel = meta.story({
  args: { level: 2 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 2 })).toHaveTextContent('Burger Kingdom')
  },
})
