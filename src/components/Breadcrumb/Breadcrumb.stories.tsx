import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'

import { Breadcrumb } from './Breadcrumb'

const meta = preview.meta({
  component: Breadcrumb,
  tags: ['ai-generated'],
})

export const CategoryTrail = meta.story({
  args: {
    items: [
      { label: 'Home', href: '#home' },
      { label: 'Categories', href: '#categories' },
      { label: 'Burgers' },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Burgers')).toHaveAttribute('aria-current', 'page')
    await expect(canvas.getByRole('link', { name: 'Categories' })).toHaveAttribute(
      'href',
      '#categories'
    )
  },
})

/** `render` swaps in a router-aware link; the crumb keeps its label and styling. */
export const CustomLinkElement = meta.story({
  args: {
    items: [
      {
        label: 'Home',
        render: (
          <a href="#home" data-router-link>
            Home
          </a>
        ),
      },
      { label: 'Burgers' },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Home' })).toHaveAttribute('data-router-link')
  },
})
