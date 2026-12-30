import { test as base, expect, type BrowserContext, type Route } from '@playwright/test';
import { AccountCreatedPage } from '@pages/AccountCreatedPage';
import { AccountDeletedPage } from '@pages/AccountDeletedPage';
import { CartPage } from '@pages/CartPage';
import { CheckoutPage } from '@pages/CheckoutPage';
import { ContactUsPage } from '@pages/ContactUsPage';
import { HomePage } from '@pages/HomePage';
import { LoginPage } from '@pages/LoginPage';
import { ProductsPage } from '@pages/ProductsPage';
import { SignupPage } from '@pages/SignupPage';
import { env } from '@config/testConfig';

const GOOGLE_BANNER_PATTERNS = [
  '**://googleads.g.doubleclick.net/**',
  '**://tpc.googlesyndication.com/**',
  '**://pagead2.googlesyndication.com/**',
  '**://googleads.g.doubleclick.net/pagead/html/r202*/zrt_lookup.html',
  '**://www.google.com/pagead/**',
  '**://www.googleadservices.com/**'
] as const;

const blockGoogleBannerRequests = async (context: BrowserContext): Promise<void> => {
  for (const pattern of GOOGLE_BANNER_PATTERNS) {
    await context.route(pattern, async (route: Route) => {
      await route.abort();
    });
  }
};

type TestOptions = {
  credentials: {
    email: string;
    password: string;
  };
};

type PageFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  contactUsPage: ContactUsPage;
  signupPage: SignupPage;
  accountCreatedPage: AccountCreatedPage;
  accountDeletedPage: AccountDeletedPage;
};

export const test = base.extend<TestOptions & PageFixtures>({
  credentials: [
    {
      email: env.userEmail,
      password: env.userPassword
    },
    { option: true }
  ],
  context: async ({ context }, use) => {
    await blockGoogleBannerRequests(context);
    await use(context);
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  contactUsPage: async ({ page }, use) => {
    await use(new ContactUsPage(page));
  },
  signupPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },
  accountCreatedPage: async ({ page }, use) => {
    await use(new AccountCreatedPage(page));
  },
  accountDeletedPage: async ({ page }, use) => {
    await use(new AccountDeletedPage(page));
  }
});

export { expect };
