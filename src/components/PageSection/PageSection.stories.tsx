import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import { Body } from '../Body'
import { Card } from '../Card'
import { PageSection } from './PageSection'

const meta = preview.meta({
  component: PageSection,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  args: {
    title: 'Popular near you',
    onTopButtonClick: fn(),
    children: (
      <Card padded>
        <Body>Burger Kingdom, Pizza Palace and Sushi Station</Body>
      </Card>
    ),
  },
})

export const Default = meta.story()

export const WithTopButton = meta.story({
  args: { topButtonLabel: 'View all' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'View all' }))
    await expect(args.onTopButtonClick).toHaveBeenCalledOnce()
  },
})
