import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'

import { Body } from '../Body'
import { FooterCard } from './FooterCard'

const meta = preview.meta({
  component: FooterCard,
  tags: ['ai-generated'],
  // Its text is light, for the dark surface of a page footer.
  decorators: [
    (Story) => (
      <div style={{ padding: 'var(--ds-space-sm)', background: 'var(--ds-color-surface-inverse)' }}>
        <Story />
      </div>
    ),
  ],
  args: { title: 'Discover us' },
})

export const LinksColumn = meta.story({
  args: {
    links: [
      { name: 'About us', href: '#about' },
      { name: 'Careers', href: '#careers' },
      { name: 'Contact', href: '#contact' },
    ],
  },
})

export const ExternalLinks = meta.story({
  args: {
    title: 'Our social media',
    links: [
      { name: 'Instagram', href: 'https://example.com/instagram', external: true },
      { name: 'YouTube', href: 'https://example.com/youtube', external: true },
    ],
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Instagram' })
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  },
})

export const CustomContent = meta.story({
  args: {
    title: 'Opening hours',
    children: (
      <Body size="S" color="inherit">
        Every day from 11:00 to 22:00
      </Body>
    ),
  },
})
