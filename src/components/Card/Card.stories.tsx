import preview from '../../../.storybook/preview'
import { fn } from 'storybook/test'

import { Badge } from '../Badge'
import { Body } from '../Body'
import { Heading } from '../Heading'
import { Link } from '../Link'
import { Review } from '../Review'
import { Card } from './Card'

const meta = preview.meta({
  component: Card,
  tags: ['ai-generated'],
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '20rem' }}>
        <Story />
      </div>
    ),
  ],
  args: { padded: true, children: <Body>Free delivery on orders over 20 euros.</Body> },
})

export const Padded = meta.story()

export const WithoutPadding = meta.story({ args: { padded: false } })

/** The link is what keyboard users reach; the card's `onClick` only enlarges the target. */
export const Interactive = meta.story({
  args: {
    interactive: true,
    onClick: fn(),
    children: (
      <>
        <Heading level={2} size={4}>
          <Link href="#burger-kingdom">Burger Kingdom</Link>
        </Heading>
        <Body size="S">Burgers and shakes, made to order.</Body>
      </>
    ),
  },
})

export const RestaurantTile = meta.story({
  args: {
    children: (
      <>
        <Heading level={2} size={4}>
          Burger Kingdom
        </Heading>
        <Review rating={4.5} />
        <Body size="S">Burgers and shakes, made to order.</Body>
        <Badge text="new" variant="positive" />
      </>
    ),
  },
})
