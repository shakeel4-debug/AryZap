import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { PreferencesPage } from '../pages/PreferencesPage';
import { SearchPage } from '../pages/SearchPage';
import {TestData} from '../test-data/testData.ts';



test('Signup and Play a Video', async ({ page }) => {
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const signupPage = new SignupPage(page);
  const preferencesPage = new PreferencesPage(page);
  const searchPage = new SearchPage(page);

  await homePage.goto();
  await homePage.clickSignIn();

  await loginPage.goToSignup();
  await signupPage.createAccount(TestData.user.email, TestData.user.password);

  await preferencesPage.selectGenderAndAge();
  await preferencesPage.selectGenres();

  await searchPage.searchAndPlay('comedy');
});
