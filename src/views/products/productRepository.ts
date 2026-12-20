export interface Product {
  id: number
  name: string
  sku: string
  price: number
  status: 'active' | 'draft'
  createdAt: string
}

export type ProductInput = Pick<Product, 'name' | 'sku' | 'price' | 'status'>

const storageKey = 'quasar-admin-products-v1'
const seed: Product[] = [
  {
    id: 1,
    name: '無線藍牙耳機',
    sku: 'AUD-001',
    price: 2590,
    status: 'active',
    createdAt: '2026-12-15',
  },
  {
    id: 2,
    name: '機械式鍵盤',
    sku: 'KEY-002',
    price: 3290,
    status: 'active',
    createdAt: '2026-12-12',
  },
  {
    id: 3,
    name: '桌面充電座',
    sku: 'CHG-003',
    price: 1290,
    status: 'draft',
    createdAt: '2026-12-08',
  },
  {
    id: 4,
    name: '筆電收納包',
    sku: 'BAG-004',
    price: 890,
    status: 'active',
    createdAt: '2026-12-01',
  },
]

function read(): Product[] {
  const raw = localStorage.getItem(storageKey)
  if (!raw) return [...seed]
  try {
    const value: unknown = JSON.parse(raw)
    return Array.isArray(value) ? (value as Product[]) : [...seed]
  } catch {
    return [...seed]
  }
}

function write(products: Product[]) {
  localStorage.setItem(storageKey, JSON.stringify(products))
}

export function listProducts(): Product[] {
  return read()
}

export function saveProduct(input: ProductInput, id?: number): void {
  const products = read()
  if (id !== undefined) {
    const index = products.findIndex((product) => product.id === id)
    if (index < 0) throw new Error('找不到商品')
    products[index] = { ...products[index]!, ...input }
  } else {
    products.unshift({
      ...input,
      id: Math.max(0, ...products.map((product) => product.id)) + 1,
      createdAt: new Date().toISOString().slice(0, 10),
    })
  }
  write(products)
}

export function deleteProduct(id: number): void {
  write(read().filter((product) => product.id !== id))
}
