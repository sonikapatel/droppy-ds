import preview from '../../../.storybook/preview'
import { Badge } from '../Badge'
import { Body } from '../Body'
import { Heading } from '../Heading'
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

export const Interactive = meta.story({ args: { interactive: true } })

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
