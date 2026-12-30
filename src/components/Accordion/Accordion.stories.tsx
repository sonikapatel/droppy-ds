import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import { Accordion } from './Accordion'

const meta = preview.meta({
  component: Accordion,
  tags: ['ai-generated'],
  args: {
    onValueChange: fn(),
    items: [
      { value: 'delivery', title: 'How long does delivery take?', content: 'About 30 minutes.' },
      { value: 'payment', title: 'How can I pay?', content: 'By card when you check out.' },
      { value: 'refunds', title: 'Can I get a refund?', content: 'Yes, within 24 hours.' },
    ],
  },
})

/** Opening one section closes the other. */
export const OneOpenAtATime = meta.story({
  args: { defaultValue: ['delivery'] },
  play: async ({ canvas, userEvent }) => {
    const delivery = canvas.getByRole('button', { name: 'How long does delivery take?' })
    const payment = canvas.getByRole('button', { name: 'How can I pay?' })
    await userEvent.click(payment)
    await expect(payment).toHaveAttribute('aria-expanded', 'true')
    await expect(delivery).toHaveAttribute('aria-expanded', 'false')
  },
})

export const MultipleOpen = meta.story({
  args: { openMultiple: true, defaultValue: ['delivery', 'payment'] },
})

export const WithDisabledItem = meta.story({
  args: {
    items: [
      { value: 'delivery', title: 'How long does delivery take?', content: 'About 30 minutes.' },
      { value: 'catering', title: 'Catering (coming soon)', content: null, disabled: true },
    ],
  },
})
