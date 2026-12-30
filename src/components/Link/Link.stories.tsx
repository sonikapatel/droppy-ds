import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'

import { Body } from '../Body'
import { Link } from './Link'

const meta = preview.meta({
  component: Link,
  tags: ['ai-generated'],
  args: { href: '#menu', children: 'See the full menu' },
})

export const Default = meta.story()

export const InSentence = meta.story({
  args: { href: '#allergens', children: 'allergen list' },
  render: (args) => (
    <Body>
      Check the <Link {...args} /> before you order.
    </Body>
  ),
})

/** `render` swaps in a router-aware link that owns its own destination. */
export const CustomLinkElement = meta.story({
  args: { href: undefined, render: <a href="#cart">Go to cart</a>, children: 'Go to cart' },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Go to cart' })
    await expect(link).toHaveAttribute('href', '#cart')
    await expect(link).toHaveClass('droppy-Link')
  },
})
