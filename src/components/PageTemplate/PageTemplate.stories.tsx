import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'

import { Body } from '../Body'
import { Container } from '../Container'
import { FooterCard } from '../FooterCard'
import { PageSection } from '../PageSection'
import { TopBanner } from '../TopBanner'
import { PageTemplate } from './PageTemplate'

const meta = preview.meta({
  component: PageTemplate,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  args: {
    children: (
      <PageSection title="Popular near you">
        <Body>Burger Kingdom, Pizza Palace and Sushi Station</Body>
      </PageSection>
    ),
  },
})

export const FullPageTemplate = meta.story({
  args: {
    header: <TopBanner title="Restaurants" />,
    footer: (
      <footer
        style={{ padding: 'var(--ds-space-md) 0', background: 'var(--ds-color-surface-inverse)' }}
      >
        <Container>
          <FooterCard title="Discover us" links={[{ name: 'About us', href: '#about' }]} />
        </Container>
      </footer>
    ),
  },
  play: async ({ canvas }) => {
    // Header and footer sit outside the main landmark.
    const main = canvas.getByRole('main')
    await expect(main).not.toContainElement(canvas.getByRole('heading', { name: 'Restaurants' }))
    await expect(main).not.toContainElement(canvas.getByRole('contentinfo'))
  },
})

export const ContentOnly = meta.story()
