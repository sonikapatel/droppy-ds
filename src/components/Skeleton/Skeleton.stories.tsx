import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Card } from '../Card'
import { Heading } from '../Heading'
import { Skeleton } from './Skeleton'

const meta = preview.meta({
  component: Skeleton,
  tags: ['ai-generated'],
})

export const Default = meta.story()

export const FixedSize = meta.story({ args: { width: 160, height: 90 } })

/** Without a height it takes on the size of the text around it. */
export const InHeading = meta.story({
  args: { width: '60%' },
  render: (args) => (
    <Heading level={2} aria-label="Loading restaurant name">
      <Skeleton {...args} />
    </Heading>
  ),
})

export const LoadingCard = meta.story({
  render: () => (
    <Card padded aria-busy="true" style={{ maxWidth: '20rem' }}>
      <Skeleton height={120} />
      <Heading level={3} size={5} aria-label="Loading restaurant name">
        <Skeleton width="70%" />
      </Heading>
      <Body size="S">
        <Skeleton width="40%" />
      </Body>
    </Card>
  ),
})
