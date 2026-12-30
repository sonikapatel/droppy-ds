import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import { IconButton } from './IconButton'

const meta = preview.meta({
  component: IconButton,
  tags: ['ai-generated'],
  args: { name: 'arrow-right', 'aria-label': 'Next', onClick: fn() },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const Small = meta.story({ args: { small: true } })

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Next' })).toBeDisabled()
  },
})
