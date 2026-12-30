import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import { Button } from './Button'

const meta = preview.meta({
  component: Button,
  tags: ['ai-generated'],
  args: { onClick: fn() },
})

export const Primary = meta.story({
  args: { children: 'Order now' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Order now' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const Clear = meta.story({ args: { children: 'Cancel', clear: true } })

export const Large = meta.story({ args: { children: 'Checkout', large: true } })

export const WithIcon = meta.story({ args: { children: 'View cart', icon: 'cart' } })

export const IconOnly = meta.story({
  args: { 'aria-label': 'Close', icon: 'cross', clear: true, round: true, iconSize: 16 },
})

export const Disabled = meta.story({
  args: { children: 'Order now', disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Order now' })).toBeDisabled()
  },
})

/** Fails if the preview stops loading Droppy's tokens or theme stylesheet. */
export const CssCheck = meta.story({
  args: { children: 'Order now' },
  play: async ({ canvas }) => {
    // --ds-color-action-primary → --ds-palette-neutral-950
    await expect(getComputedStyle(canvas.getByRole('button')).backgroundColor).toBe(
      'rgb(32, 32, 32)'
    )
  },
})
