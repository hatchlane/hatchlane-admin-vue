export interface NavigationItem {
  label: string
  labelKey?: string
  icon: string
  to?: string
  caption?: string
  captionKey?: string
  children?: NavigationItem[]
}

export const navigation: NavigationItem[] = [
  {
    label: '總覽',
    labelKey: 'nav.dashboard',
    icon: 'fa-solid fa-chart-pie',
    to: '/dashboard',
    captionKey: 'nav.dashboardCaption',
  },
  {
    label: '營運管理',
    labelKey: 'nav.operations',
    icon: 'fa-solid fa-briefcase',
    children: [
      {
        label: '商品管理',
        labelKey: 'nav.products',
        icon: 'fa-solid fa-box',
        to: '/products',
        captionKey: 'nav.productsCaption',
      },
    ],
  },
]

export function findNavigationTrail(path: string, items = navigation): NavigationItem[] {
  for (const item of items) {
    if (item.to === path || (item.to && path.startsWith(`${item.to}/`))) {
      return [item]
    }
    if (item.children) {
      const childTrail = findNavigationTrail(path, item.children)
      if (childTrail.length) return [item, ...childTrail]
    }
  }
  return []
}
