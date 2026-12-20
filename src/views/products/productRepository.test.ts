import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { deleteProduct, listProducts, saveProduct } from './productRepository'

const storage = new Map<string, string>()

beforeEach(() => {
  storage.clear()
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  })
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2026-12-21T12:00:00Z'))
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('product repository', () => {
  it('creates, updates, and deletes products in local storage', () => {
    const initialCount = listProducts().length
    saveProduct({ name: '測試商品', sku: 'TEST-001', price: 500, status: 'draft' })

    const created = listProducts()[0]!
    expect(listProducts()).toHaveLength(initialCount + 1)
    expect(created).toMatchObject({ name: '測試商品', sku: 'TEST-001', createdAt: '2026-12-21' })

    saveProduct({ name: '更新商品', sku: 'TEST-001', price: 600, status: 'active' }, created.id)
    expect(listProducts()[0]).toMatchObject({ id: created.id, name: '更新商品', price: 600 })

    deleteProduct(created.id)
    expect(listProducts()).toHaveLength(initialCount)
    expect(listProducts().some((product) => product.id === created.id)).toBe(false)
  })

  it('falls back to seed data when stored JSON is invalid', () => {
    storage.set('quasar-admin-products-v1', '{broken')
    expect(listProducts()).toHaveLength(4)
  })
})
