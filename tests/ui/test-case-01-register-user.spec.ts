import { test } from '@playwright/test';
import { HomePage } from '../../pages/home.page';
import { LoginPage } from '../../pages/login.page';
import { SignupPage } from '../../pages/signup.page';
import { AccountPage } from '../../pages/account.page';
import { generateUser } from '../../data/user.data';

test('Test Case 1: реєстрація нового користувача та видалення акаунта', async ({ page }) => {
  const user = generateUser();

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const signupPage = new SignupPage(page);
  const accountPage = new AccountPage(page);

  await test.step('Відкрити http://automationexercise.com', async () => {
    await homePage.open();
  });

  await test.step('Перевірити, що головна сторінка відкрилась', async () => {
    await homePage.expectLoaded();
  });

  await test.step("Клікнути 'Signup / Login'", async () => {
    await homePage.goToSignupLogin();
  });

  await test.step("Перевірити, що видно 'New User Signup!'", async () => {
    await loginPage.expectNewUserSignupVisible();
  });

  await test.step("Ввести ім'я та пошту, натиснути 'Signup'", async () => {
    await loginPage.signup(user.name, user.email);
  });

  await test.step("Перевірити, що видно 'ENTER ACCOUNT INFORMATION'", async () => {
    await signupPage.expectEnterAccountInfoVisible();
  });

  await test.step('Заповнити Title, Name, Email, Password, Date of birth', async () => {
    await signupPage.fillAccountInformation(user);
  });

  await test.step('Відмітити чекбокси newsletter та special offers', async () => {
    await signupPage.checkNewsletterAndOffers();
  });

  await test.step('Заповнити адресні дані', async () => {
    await signupPage.fillAddressInformation(user);
  });

  await test.step("Натиснути 'Create Account'", async () => {
    await signupPage.createAccount();
  });

  await test.step("Перевірити, що видно 'ACCOUNT CREATED!'", async () => {
    await accountPage.expectAccountCreated();
  });

  await test.step("Натиснути 'Continue'", async () => {
    await accountPage.clickContinue();
  });

  await test.step("Перевірити напис 'Logged in as username'", async () => {
    await homePage.expectLoggedInAs(user.name);
  });

  await test.step("Натиснути 'Delete Account'", async () => {
    await homePage.deleteAccount();
  });

  await test.step("Перевірити 'ACCOUNT DELETED!' і натиснути 'Continue'", async () => {
    await accountPage.expectAccountDeleted();
    await accountPage.clickContinue();
  });
});
