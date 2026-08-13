import { test } from '@playwright/test';
import { HomePage } from '../../pages/home.page';
import { ContactUsPage } from '../../pages/contact-us.page';

test('Test Case 6: Звʼязатися з розробниками сайту', async ({ page }) => {
    const homePage = new HomePage(page);
    const contactUsPage = new ContactUsPage(page);

    await test.step('Відкрити http://automationexercise.com', async () => {
        await homePage.open();
    });
    await test.step('Перевірка, що головна сторінка завантажилась', async () => {
        await homePage.expectLoaded();
    });
    await test.step('Клік по Contact Us', async () => {
        await homePage.goToContactUsPage();
    });
    await test.step('Перевірка заголовок GET IN TOUCH видимий', async () => {
        await contactUsPage.expectGetInTouchVisible();
    });
    await test.step('Заповнити контактну форму', async () => {
        await contactUsPage.fillContactForm('Diana', 'jkvjlfb@gmail.com', 'hvvjhsd', 'sndfjks');
    });
    await test.step('Завантажити файл', async () => {
        await contactUsPage.uploadFile('test-files/upload-test.txt');
    });
    await test.step('Відправити форму', async () => {
        await contactUsPage.submitContactForm();
    });
    await test.step('Форма відправлена успішно!', async () => {
        await contactUsPage.expectSuccessMessageVisible();
    });
    await test.step('Повернутись на головну сторінку', async() => {
        await contactUsPage.clickButtonHome();
    });
    await test.step('Головна сторінка видима', async() => {
        await homePage.expectLoaded();
    });
});