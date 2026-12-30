import preview from '../../../.storybook/preview'
import { useState } from 'react'
import { expect, fn, waitFor, within } from 'storybook/test'

import { Body } from '../Body'
import { Button } from '../Button'
import { Sidebar } from './Sidebar'

const meta = preview.meta({
  component: Sidebar,
  tags: ['ai-generated'],
  args: {
    isOpen: false,
    title: 'Your order',
    onClose: fn(),
    children: <Body>1 × Cheeseburger</Body>,
  },
  render: function Render(args) {
    const [isOpen, setIsOpen] = useState(args.isOpen)
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>View order</Button>
        <Sidebar
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false)
            args.onClose()
          }}
        />
      </>
    )
  },
})

export const Open = meta.story({ args: { isOpen: true } })

export const WithFooter = meta.story({
  args: {
    isOpen: true,
    footer: (
      <div>
        <Body>Total: €8.50</Body>
        <Button large>Checkout</Button>
      </div>
    ),
  },
})

export const OpenAndClose = meta.story({
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    // The panel portals to the body, outside the story's canvas.
    const page = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'View order' }))
    const panel = await page.findByRole('dialog', { name: 'Your order' })
    await waitFor(() => expect(panel).toBeVisible())

    await userEvent.click(page.getByRole('button', { name: 'close sidebar' }))
    await waitFor(() => expect(page.queryByRole('dialog')).not.toBeInTheDocument())
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})
