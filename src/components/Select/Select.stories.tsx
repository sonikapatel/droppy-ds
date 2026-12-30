import preview from '../../../.storybook/preview'
import { useState } from 'react'
import { expect, fn } from 'storybook/test'

import { Select } from './Select'

const meta = preview.meta({
  component: Select,
  tags: ['ai-generated'],
  args: { onChange: fn() },
  render: function Render(args) {
    const [value, setValue] = useState(args.value)
    return (
      <Select
        {...args}
        value={value}
        onChange={(next) => {
          setValue(next)
          args.onChange?.(next)
        }}
      />
    )
  },
})

export const TextOptions = meta.story({
  args: { label: 'Cuisine', options: ['Burgers', 'Pizza', 'Sushi'], value: 'Pizza' },
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByLabelText('Cuisine')
    await userEvent.selectOptions(select, 'Sushi')
    await expect(select).toHaveValue('Sushi')
    await expect(args.onChange).toHaveBeenCalledWith('Sushi')
  },
})

/** Numeric options are handed back as numbers, not strings. */
export const NumericOptions = meta.story({
  args: { label: 'Servings', options: [1, 2, 3, 4], value: 1 },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.selectOptions(canvas.getByLabelText('Servings'), '3')
    await expect(args.onChange).toHaveBeenCalledWith(3)
  },
})

export const Disabled = meta.story({
  args: { label: 'Cuisine', options: ['Burgers', 'Pizza'], value: 'Pizza', disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Cuisine')).toBeDisabled()
  },
})
