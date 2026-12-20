import { describe, expect, it } from 'vitest'
import { findNavigationTrail, type NavigationItem } from './navigation'

describe('navigation trail', () => {
  const items: NavigationItem[] = [
    {
      label: 'Operations',
      icon: 'fa-solid fa-briefcase',
      children: [
        {
          label: 'Inventory',
          icon: 'fa-solid fa-boxes-stacked',
          children: [{ label: 'Products', icon: 'fa-solid fa-box', to: '/products' }],
        },
      ],
    },
  ]

  it('finds nested menu parents for a list and its detail route', () => {
    expect(findNavigationTrail('/products', items).map((item) => item.label)).toEqual([
      'Operations',
      'Inventory',
      'Products',
    ])
    expect(findNavigationTrail('/products/42', items).map((item) => item.label)).toEqual([
      'Operations',
      'Inventory',
      'Products',
    ])
  })

  it('does not match a different route with a shared prefix', () => {
    expect(findNavigationTrail('/products-archive', items)).toEqual([])
  })
})
