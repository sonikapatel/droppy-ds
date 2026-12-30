import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import { Button } from './Button'

const meta = preview.meta({
  component: Button,
  tags: ['ai-generated'],
  args: { onClick: fn() },
})

export const PrimaryAction = meta.story({
  args: { children: 'Order now' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Order now' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const Clear = meta.story({ args: { children: 'Cancel', clear: true } })

export const Large = meta.story({ args: { children: 'Checkout', large: true } })

export const WithIcon = meta.story({ args: { children: 'View cart', icon: 'cart' } })

export const RoundIconOnly = meta.story({
  args: { 'aria-label': 'Close', icon: 'cross', clear: true, round: true, iconSize: 16 },
})

export const Disabled = meta.story({
  args: { children: 'Order now', disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Order now' })).toBeDisabled()
  },
})

/** The way out comes first and stays quiet; the primary action comes last. */
export const ConfirmAndCancelPair = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', gap: 'var(--ds-space-xs)' }}>
      <Button {...args} clear>
        Keep browsing
      </Button>
      <Button {...args}>Place order</Button>
    </div>
  ),
})

/** Clicks do nothing while loading, but the button keeps its name and focus. */
export const Loading = meta.story({
  args: { children: 'Placing order', loading: true },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Placing order' })
    await expect(button).toHaveAttribute('aria-busy', 'true')
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.click(button)
    await expect(args.onClick).not.toHaveBeenCalled()
  },
})

/** The spinner takes the icon's place. */
export const LoadingReplacesIcon = meta.story({
  args: { children: 'Adding to cart', icon: 'cart', loading: true },
})

/** Fails if the preview stops loading Droppy's tokens or theme stylesheet. */
export const TestThemeFillApplied = meta.story({
  // A test, not an example: hidden from agents.
  tags: ['!manifest'],
  args: { children: 'Order now' },
  play: async ({ canvas }) => {
    // --ds-color-action-primary → --ds-palette-brand-500
    await expect(getComputedStyle(canvas.getByRole('button')).backgroundColor).toBe(
      'rgb(34, 172, 167)'
    )
  },
})
