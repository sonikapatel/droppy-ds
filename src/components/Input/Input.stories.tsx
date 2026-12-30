import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'

import { Input } from './Input'

const meta = preview.meta({
  component: Input,
  tags: ['ai-generated'],
  args: { label: 'Email' },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Email')
    await userEvent.type(input, 'sam@example.com')
    await expect(input).toHaveValue('sam@example.com')
  },
})

export const WithPlaceholder = meta.story({
  args: { label: 'Delivery address', placeholder: 'Street and house number' },
})

export const WithError = meta.story({
  args: { defaultValue: 'sam@', error: 'Enter a complete email address' },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Email')).toHaveAccessibleDescription(
      'Enter a complete email address'
    )
  },
})

export const Disabled = meta.story({
  args: { defaultValue: 'sam@example.com', disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Email')).toBeDisabled()
  },
})
