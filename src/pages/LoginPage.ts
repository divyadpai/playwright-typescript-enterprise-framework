import {type Page, type Locator} from '@playwright/test'
import { Logger } from '../utils/logger';


export class LoginPage{
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
  }

  async navigateToLoginPage(): Promise<void> {
    Logger.info('Navigating to SauceDemo login page');
    await this.page.goto('/');
    Logger.info('Login page navigation completed');
  }

  async login(username: string, password: string): Promise<void> {
    Logger.info('Starting login operation');
    await this.usernameInput.fill(username);
    Logger.debug('Username entered');
    await this.passwordInput.fill(password);
    Logger.debug('Password field populated');
    await this.loginButton.click();
    Logger.info('Login button clicked');
  }
}