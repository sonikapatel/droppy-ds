import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { ScrollArea } from './ScrollArea'

const dishes = Array.from({ length: 20 }, (_, index) => `Dish ${index + 1}`)

const list = (
  <>
    {dishes.map((dish) => (
      <Body key={dish} size="S">
        {dish}
      </Body>
    ))}
  </>
)

const row = (
  <div style={{ display: 'flex', gap: 'var(--ds-space-sm)', width: 'max-content' }}>
    {dishes.map((dish) => (
      <Body key={dish} size="S" type="span">
        {dish}
      </Body>
    ))}
  </div>
)

const meta = preview.meta({
  component: ScrollArea,
  tags: ['ai-generated'],
})

export const Vertical = meta.story({ args: { children: list } })

export const Horizontal = meta.story({ args: { orientation: 'horizontal', children: row } })

export const Both = meta.story({
  args: {
    orientation: 'both',
    children: (
      <>
        {row}
        {list}
      </>
    ),
  },
})
