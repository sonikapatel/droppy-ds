import preview from '../../../.storybook/preview'
import { expect, waitFor, within } from 'storybook/test'

import { Button } from '../Button'
import { ToastProvider, useToast } from './Toast'

const AddToCart = () => {
  const toast = useToast()
  return (
    <Button
      onClick={() => toast.add({ title: 'Added to cart', description: 'Cheeseburger, 1 item' })}
    >
      Add to cart
    </Button>
  )
}

const PlaceOrder = () => {
  const toast = useToast()
  return (
    <Button
      onClick={() =>
        toast.promise(Promise.resolve(), {
          loading: { title: 'Placing your order' },
          success: { title: 'Order placed', description: 'Your food is on its way.' },
          error: { type: 'error', title: 'Order not placed', description: 'Nothing was charged.' },
        })
      }
    >
      Place order
    </Button>
  )
}

const meta = preview.meta({
  component: ToastProvider,
  tags: ['ai-generated'],
  // No auto-dismiss, so the toast stays up while you look at it.
  args: { timeout: 0, children: <AddToCart /> },
})

export const AddedToCart = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Add to cart' }))
    // Toasts portal to the body, outside the story's canvas.
    const page = within(canvasElement.ownerDocument.body)
    const description = await page.findByText('Cheeseburger, 1 item')
    await waitFor(() => expect(description).toBeVisible())
  },
})

export const DismissedWithButton = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    const page = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole('button', { name: 'Add to cart' }))
    await userEvent.click(await page.findByText('Dismiss'))
    await waitFor(() => expect(page.queryByText('Cheeseburger, 1 item')).not.toBeInTheDocument())
  },
})

/** One toast follows the work: it starts as "Placing your order" and ends with the outcome. */
export const OrderPlacedWithPromise = meta.story({
  args: { children: <PlaceOrder /> },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const page = within(canvasElement.ownerDocument.body)
    await userEvent.click(canvas.getByRole('button', { name: 'Place order' }))
    await expect(await page.findByRole('dialog', { name: 'Order placed' })).toBeInTheDocument()
    await waitFor(() => expect(page.getByText('Your food is on its way.')).toBeVisible())
  },
})
