import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Card } from '../Card'
import { Container } from './Container'

const meta = preview.meta({
  component: Container,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  args: {
    children: (
      <Card padded>
        <Body>Page content, held to the maximum width with padding on both sides.</Body>
      </Card>
    ),
  },
})

export const BoundedPageContent = meta.story()

/** Edge to edge until the desktop breakpoint, then the same as the default. */
export const FullWidthBelowDesktop = meta.story({
  args: { desktopOnly: true },
  globals: { viewport: { value: 'mobile1', isRotated: false } },
})
