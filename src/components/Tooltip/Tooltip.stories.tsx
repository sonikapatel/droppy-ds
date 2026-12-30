import preview from '../../../.storybook/preview'
import { expect, waitFor, within } from 'storybook/test'

import { IconButton } from '../IconButton'
import { Tooltip } from './Tooltip'

const meta = preview.meta({
  component: Tooltip,
  tags: ['ai-generated'],
  parameters: { layout: 'centered' },
  args: {
    label: 'View your cart',
    children: <IconButton name="cart" aria-label="Cart" />,
  },
})

export const Closed = meta.story()

export const OpenOnFocus = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Cart' })).toHaveFocus()
    // The tip portals to the body, outside the story's canvas.
    const tip = await within(canvasElement.ownerDocument.body).findByText('View your cart')
    await waitFor(() => expect(tip).toBeVisible())
  },
})
