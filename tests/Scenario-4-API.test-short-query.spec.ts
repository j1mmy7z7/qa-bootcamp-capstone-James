import { test, expect, APIRequestContext } from '@playwright/test'

let apiContext: APIRequestContext;

test.beforeAll(async ({ playwright }) => {
  apiContext = await playwright.request.newContext({
    baseURL: 'https://api.practicesoftwaretesting.com'
  })
})

test.afterAll(async () => {
  await apiContext.dispose()
})

test('should find products matching a two-character query anywhere in the name', async () => {
  const query = 'er'

  const response = await apiContext.get('/products/search', {
    params: { q: query }
  })

  expect(response.status()).toBe(200)

  const body = await response.json()
  const products = body.data

  expect(products.length).toBeGreaterThan(0)

  for (const product of products) {
    expect(product.name.toLowerCase()).toContain(query)
  }

  // Confirm at least one result has the query somewhere other than the beginning.
  expect(
    products.some((product: { name: string }) =>
      product.name.toLowerCase().indexOf(query) > 0
    )
  ).toBe(true)
})

test('should accept a one-character query and return matching products', async () => {
  const query = 'a'

  const response = await apiContext.get('/products/search', {
    params: { q: query }
  })

  expect(response.status()).toBe(200)

  const body = await response.json()
  const products = body.data

  expect(products.length).toBeGreaterThan(0)

  for (const product of products) {
    expect(product.name.toLowerCase()).toContain(query)
  }
})

test('should return an empty list when no search query is provided', async () => {
  const response = await apiContext.get('/products/search')

  expect(response.status()).toBe(200)

  const body = await response.json()

  expect(body.data).toEqual([])
  expect(body.total).toBe(0)
})
