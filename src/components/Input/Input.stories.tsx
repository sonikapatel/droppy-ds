import preview from '../../../.storybook/preview'
import { useState } from 'react'
import { expect, fn } from 'storybook/test'

import { Body } from '../Body'
import { Button } from '../Button'
import { ProgressBar } from '../ProgressBar'
import { Input } from './Input'

const placeOrder = fn()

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

/** Field errors stay by their field; a failed order stays above the buttons, with everything typed kept. */
export const DeliveryForm = meta.story({
  beforeEach: () => {
    placeOrder.mockRejectedValue(new Error('offline'))
  },
  render: function Render() {
    const [postcode, setPostcode] = useState('')
    const [postcodeError, setPostcodeError] = useState('')
    const [orderFailed, setOrderFailed] = useState(false)
    const [isPlacing, setIsPlacing] = useState(false)

    const submit = async () => {
      setOrderFailed(false)
      setPostcodeError(postcode ? '' : 'Enter a full postcode, e.g. 1043 DX')
      if (!postcode) return

      setIsPlacing(true)
      try {
        await placeOrder({ postcode })
      } catch {
        setOrderFailed(true)
      }
      setIsPlacing(false)
    }

    return (
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          submit()
        }}
      >
        <div style={{ marginBottom: 'var(--ds-space-sm)' }}>
          <Body>Step 2 of 2: Delivery details</Body>
          <ProgressBar label="Checkout progress" value={2} max={2} />
        </div>
        <Input
          label="Postcode"
          name="postcode"
          autoComplete="postal-code"
          value={postcode}
          onChange={(event) => setPostcode(event.target.value)}
          error={postcodeError}
          aria-invalid={Boolean(postcodeError)}
        />
        {orderFailed && (
          <Body role="alert" color="var(--ds-color-text-error)">
            We could not place your order. Nothing was charged, so please try again.
          </Body>
        )}
        <div style={{ display: 'flex', gap: 'var(--ds-space-xs)' }}>
          <Button clear>Previous</Button>
          <Button type="submit" loading={isPlacing}>
            Place order
          </Button>
        </div>
      </form>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const postcode = canvas.getByLabelText('Postcode')
    const submit = canvas.getByRole('button', { name: 'Place order' })

    await userEvent.click(submit)
    await expect(postcode).toBeInvalid()
    await expect(placeOrder).not.toHaveBeenCalled()

    await userEvent.type(postcode, '1043 DX')
    await userEvent.click(submit)
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      'We could not place your order'
    )
    await expect(postcode).toBeValid()
    await expect(postcode).toHaveValue('1043 DX')
    await expect(submit).toBeEnabled()
  },
})
