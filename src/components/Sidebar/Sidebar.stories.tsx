import preview from '../../../.storybook/preview'
import { useState } from 'react'
import { expect, fn, waitFor, within } from 'storybook/test'

import { Body } from '../Body'
import { Button } from '../Button'
import { Sidebar } from './Sidebar'

const placeOrder = fn()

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

/** The checkout button shows a spinner and ignores further clicks while the order is being placed. */
export const PlacingOrder = meta.story({
  args: { isOpen: true },
  // Written out in full, so the snippet agents copy shows where `loading` comes from.
  render: function Render(args) {
    const [isOpen, setIsOpen] = useState(args.isOpen)
    const [isPlacing, setIsPlacing] = useState(false)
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
          footer={
            <div>
              <Body>Total: €8.50</Body>
              <Button
                large
                loading={isPlacing}
                onClick={() => {
                  setIsPlacing(true)
                  placeOrder()
                }}
              >
                Place order
              </Button>
            </div>
          }
        />
      </>
    )
  },
  play: async ({ canvasElement, userEvent }) => {
    // The panel portals to the body, outside the story's canvas.
    const page = within(canvasElement.ownerDocument.body)
    const button = await page.findByRole('button', { name: 'Place order' })

    await userEvent.click(button)
    await expect(button).toHaveAttribute('aria-busy', 'true')
    await expect(button).toHaveAccessibleName('Place order')
    await expect(button).toHaveFocus()

    // A second click must not place a second order.
    await userEvent.click(button)
    await expect(placeOrder).toHaveBeenCalledOnce()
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
