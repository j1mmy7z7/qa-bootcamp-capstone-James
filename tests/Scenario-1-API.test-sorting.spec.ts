import { test, expect, APIRequestContext } from '@playwright/test';

let apiContext: APIRequestContext;

test.beforeAll(async ({ playwright }) => {
  apiContext = await playwright.request.newContext({
    baseURL: 'https://api.practicesoftwaretesting.com'
  })
})

test.afterAll(async () => {
  await apiContext.dispose()
})


  test('should sort products by price from low to high', async () => {
    const response = await apiContext.get('/products?sort=price,asc');

    expect(response.status()).toBe(200);

    const body = await response.json();
    const prices = body.data.map((product: any) => product.price);

    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

test('should return 404 when an invalid sort field is provided', async () => {
    test.fail("When we send an invalid sort choice the server returns 500 ")
    const response = await apiContext.get('/products?sort=invalid,asc');

    expect(response.status()).toBe(404);
  });

test('should return the same product when sorting a single result', async () => {
  const categoriesResponse = await apiContext.get('/categories/tree');

  expect(categoriesResponse.status()).toBe(200);

  const categories = await categoriesResponse.json();

  const powerTools = categories.find(
    (category: { name: string }) => category.name === 'Power Tools'
  );

  expect(powerTools).toBeDefined();

  const saw = powerTools.sub_categories.find(
    (category: { name: string }) => category.name === 'Saw'
  );

  expect(saw).toBeDefined();

  const ascendingResponse = await apiContext.get(
    `/products?by_category=${saw.id}&sort=price,asc`
  );

  const descendingResponse = await apiContext.get(
    `/products?by_category=${saw.id}&sort=price,desc`
  );

  expect(ascendingResponse.status()).toBe(200);
  expect(descendingResponse.status()).toBe(200);

  const ascendingBody = await ascendingResponse.json();
  const descendingBody = await descendingResponse.json();

  expect(ascendingBody.total).toBe(1);
  expect(descendingBody.total).toBe(1);

  expect(ascendingBody.data[0].id).toBe(descendingBody.data[0].id);
});
