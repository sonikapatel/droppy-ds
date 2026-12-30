import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import { Icon } from '../Icon'
import { ErrorBlock } from './ErrorBlock'

const meta = preview.meta({
  component: ErrorBlock,
  tags: ['ai-generated'],
  args: {
    title: 'No restaurants found',
    body: 'Nothing in this category delivers to your address yet.',
    buttonText: 'See all restaurants',
    onButtonClick: fn(),
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'See all restaurants' }))
    await expect(args.onButtonClick).toHaveBeenCalledOnce()
  },
})

export const WithIllustration = meta.story({
  args: {
    title: 'Your cart is empty',
    body: 'Add something tasty to get started.',
    buttonText: 'Browse the menu',
    illustration: <Icon name="cart" size="8rem" />,
  },
})
