import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'

import { Heading } from './Heading'

const meta = preview.meta({
  component: Heading,
  tags: ['ai-generated'],
  args: { children: 'Hungry? Find your next meal' },
})

export const Default = meta.story()

export const Levels = meta.story({
  render: () => (
    <>
      <Heading level={1}>Heading level 1</Heading>
      <Heading level={2}>Heading level 2</Heading>
      <Heading level={3}>Heading level 3</Heading>
      <Heading level={4}>Heading level 4</Heading>
      <Heading level={5}>Heading level 5</Heading>
    </>
  ),
})

/** `size` changes the look while `level` keeps the document outline right. */
export const SizeApartFromLevel = meta.story({
  args: { level: 2, size: 5 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 2 })).toHaveClass('droppy-Heading--5')
  },
})
