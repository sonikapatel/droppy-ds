import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import { Icon } from '../Icon'
import { PageSection } from '../PageSection'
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

/** The section's title is an `h2`, so the block's own title drops to level 3. */
export const FailedPageSection = meta.story({
  args: {
    title: 'We could not load the restaurants',
    body: 'Check your connection and try again.',
    buttonText: 'Try again',
    level: 3,
  },
  render: (args) => (
    <PageSection title="Popular near you">
      <ErrorBlock {...args} />
    </PageSection>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 2 })).toHaveTextContent('Popular near you')
    await expect(canvas.getByRole('heading', { level: 3 })).toHaveTextContent(
      'We could not load the restaurants'
    )
  },
})
