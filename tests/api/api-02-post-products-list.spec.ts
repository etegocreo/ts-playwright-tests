import { test, expect } from "@playwright/test";

test('API 2: POST to all products list', async({request}) => {
    const response = await test.step('Надіслати POST-запит на список товарів', async () => {
        return request.post('/api/productsList');
    });
    await test.step('Перевірка справжнього HTTP-статусу', async() => {
        expect(response.status()).toBe(200);
    });
    const body = await test.step('Збереження відповіді як JSON', async() => {
       return response.json(); 
    });
    await test.step('Перевірка, що метод не підтримується',  async() => {
        expect(body.responseCode).toBe(405);
    });
    await test.step('Перевірка тексту повідомлення від серверу', async() => {
        expect(body.message).toBe('This request method is not supported.');
    });
});