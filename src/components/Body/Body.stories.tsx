import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'

import { Body } from './Body'

const meta = preview.meta({
  component: Body,
  tags: ['ai-generated'],
  args: { children: 'Fresh burgers, delivered to your door in about 30 minutes.' },
})

export const Default = meta.story()

export const Sizes = meta.story({
  render: (args) => (
    <>
      <Body {...args} />
      <Body {...args} size="S" />
      <Body {...args} size="XS" />
      <Body {...args} size="XXS" />
    </>
  ),
})

export const Weights = meta.story({
  render: (args) => (
    <>
      <Body {...args} fontWeight="regular" />
      <Body {...args} fontWeight="medium" />
      <Body {...args} fontWeight="bold" />
      <Body {...args} fontWeight="black" />
    </>
  ),
})

/** `type` changes the element only; the type scale stays the same. */
export const InlineSpan = meta.story({
  args: { type: 'span', children: '3 items' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('3 items').tagName).toBe('SPAN')
  },
})
