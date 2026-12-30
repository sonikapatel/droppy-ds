import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'

import { Body } from '../Body'
import { Tabs } from './Tabs'

const meta = preview.meta({
  component: Tabs,
  tags: ['ai-generated'],
  args: {
    defaultValue: 'menu',
    onValueChange: fn(),
    tabs: [
      { value: 'menu', label: 'Menu', content: <Body>Burgers, fries and shakes.</Body> },
      { value: 'reviews', label: 'Reviews', content: <Body>Rated 4.5 by 120 people.</Body> },
      { value: 'info', label: 'Info', content: <Body>Open daily from 11:00 to 22:00.</Body> },
    ],
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const reviews = canvas.getByRole('tab', { name: 'Reviews' })
    await userEvent.click(reviews)
    await expect(reviews).toHaveAttribute('aria-selected', 'true')
    await expect(await canvas.findByText('Rated 4.5 by 120 people.')).toBeVisible()
  },
})

export const WithDisabledTab = meta.story({
  args: {
    tabs: [
      { value: 'menu', label: 'Menu', content: <Body>Burgers, fries and shakes.</Body> },
      { value: 'reviews', label: 'Reviews', content: null, disabled: true },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('tab', { name: 'Reviews' })).toHaveAttribute(
      'aria-disabled',
      'true'
    )
  },
})
