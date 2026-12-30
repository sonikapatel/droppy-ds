import preview from '../../../.storybook/preview'
import { Body } from '../Body'
import { Icon, iconNames } from './Icon'

const meta = preview.meta({
  component: Icon,
  tags: ['ai-generated'],
  args: { name: 'cart' },
})

export const Default = meta.story()

export const Large = meta.story({ args: { size: '4rem' } })

export const CustomColor = meta.story({
  args: { name: 'star', color: 'var(--ds-palette-brand-500)' },
})

export const AllIcons = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--ds-space-sm)' }}>
      {iconNames.map((name) => (
        <div key={name} style={{ textAlign: 'center' }}>
          <Icon {...args} name={name} />
          <Body size="XS">{name}</Body>
        </div>
      ))}
    </div>
  ),
})
