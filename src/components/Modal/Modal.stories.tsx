import preview from '../../../.storybook/preview'
import { useState } from 'react'
import { expect, fn, waitFor, within } from 'storybook/test'

import { Body } from '../Body'
import { Button } from '../Button'
import { Heading } from '../Heading'
import { Modal } from './Modal'

const meta = preview.meta({
  component: Modal,
  tags: ['ai-generated'],
  args: {
    isOpen: false,
    onClose: fn(),
    'aria-label': 'Remove this item?',
    children: null,
  },
  render: function Render(args) {
    const [isOpen, setIsOpen] = useState(args.isOpen)
    const close = () => {
      setIsOpen(false)
      args.onClose()
    }
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Remove item</Button>
        <Modal {...args} isOpen={isOpen} onClose={close}>
          {/* Modal leaves content padding to the caller. */}
          <div style={{ padding: 'var(--ds-space-md)' }}>
            <Heading level={2} size={4}>
              Remove this item?
            </Heading>
            <Body>The cheeseburger will be taken out of your order.</Body>
            <Button large onClick={close}>
              Remove
            </Button>
          </div>
        </Modal>
      </>
    )
  },
})

// Same code as OpenAndClose, so agents only get that one.
export const Open = meta.story({ tags: ['!manifest'], args: { isOpen: true } })

export const OpenAndClose = meta.story({
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    // The dialog portals to the body, outside the story's canvas.
    const page = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Remove item' }))
    const dialog = await page.findByRole('dialog', { name: 'Remove this item?' })
    // It fades in, so it starts out transparent.
    await waitFor(() => expect(dialog).toBeVisible())

    await userEvent.click(page.getByRole('button', { name: 'close modal' }))
    await waitFor(() => expect(page.queryByRole('dialog')).not.toBeInTheDocument())
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})
