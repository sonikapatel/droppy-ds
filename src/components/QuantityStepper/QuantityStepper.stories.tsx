import preview from '../../../.storybook/preview'
import { useState } from 'react'
import { expect, fn } from 'storybook/test'

import { QuantityStepper } from './QuantityStepper'

const meta = preview.meta({
  component: QuantityStepper,
  tags: ['ai-generated'],
  args: { value: 2, onChange: fn(), 'aria-label': 'Cheeseburger quantity' },
  render: function Render(args) {
    const [value, setValue] = useState(args.value)
    return (
      <QuantityStepper
        {...args}
        value={value}
        onChange={(next) => {
          setValue(next)
          args.onChange(next)
        }}
      />
    )
  },
})

export const CartLineQuantity = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'increase quantity by one' }))
    await expect(canvas.getByText('3')).toBeVisible()
    await expect(args.onChange).toHaveBeenLastCalledWith(3)
  },
})

export const DecreaseDisabledAtMinimum = meta.story({
  args: { value: 1 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'decrease quantity by one' })).toBeDisabled()
  },
})

export const IncreaseDisabledAtMaximum = meta.story({
  args: { value: 5, max: 5 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'increase quantity by one' })).toBeDisabled()
  },
})
