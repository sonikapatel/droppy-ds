import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import { NumberField } from './NumberField'

const meta = preview.meta({
  component: NumberField,
  tags: ['ai-generated'],
  args: { label: 'Guests', defaultValue: 2, min: 1, max: 12, onValueChange: fn() },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Guests')
    await userEvent.click(canvas.getByRole('button', { name: 'Increase' }))
    await expect(input).toHaveValue('3')

    await userEvent.clear(input)
    await userEvent.type(input, '8')
    await userEvent.tab()
    await expect(input).toHaveValue('8')
  },
})

export const IncreaseDisabledAtMaximum = meta.story({
  args: { defaultValue: 12 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Increase' })).toBeDisabled()
  },
})

export const CurrencyFormat = meta.story({
  args: {
    label: 'Tip',
    defaultValue: 2.5,
    min: 0,
    max: 50,
    step: 0.5,
    locale: 'en-US',
    format: { style: 'currency', currency: 'EUR' },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Tip')).toHaveValue('€2.50')
  },
})

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Guests')).toBeDisabled()
  },
})
