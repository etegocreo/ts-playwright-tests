import { test, expect } from '@playwright/test';

type ProductsListResponse = {
    responseCode: number;
    products: { id: number; name: string; price: string; brand: string }[];
};

test('API 1: Отримати список усіх товарів', async ({ request }) => {
    const response = await test.step('Надіслати GET-запит на /api/productsList', async () => {
        return request.get('/api/productsList');
    });

    await test.step('Перевірка, що HTTP-статус 200', async () => {
        expect(response.status()).toBe(200);
    });

    const body = await test.step('Прочитати тіло відповіді як JSON', async () => {
        return response.json() as Promise<ProductsListResponse>;
    });

    await test.step('Перевірка, що у тілі відповіді responseCode 200', async () => {
        expect(body.responseCode).toBe(200);
    });

    await test.step('Перевірка, що список товарів не порожній', async () => {
        expect(body.products.length).toBeGreaterThan(0);
    });

    await test.step('Перевірка, що в кожного товару заповнені id, name, price і brand', async () => {
        for (const product of body.products) {
            expect(product.id).toBeGreaterThan(0);
            expect(product.name).not.toBe('');
            expect(product.price).not.toBe('');
            expect(product.brand).not.toBe('');
        }
    });
});
