import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly breadcrumbTitle: Locator;
  readonly sideMenuItems: Locator;
  readonly userMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.breadcrumbTitle = page.locator('.oxd-topbar-header-breadcrumb-module');
    this.sideMenuItems = page.locator('.oxd-main-menu-item');
    this.userMenu = page.locator('.oxd-userdropdown-tab');
  }

  async getMenuItem(name: string) {
    return this.page.getByRole('link', { name: name });
  }

  async getDashboardTitle() {
    return await this.breadcrumbTitle.textContent();
  }

  async getMenuItemCount() {
    return await this.sideMenuItems.count();
  }

  async clickUserMenu() {
    await this.userMenu.click();
  }

  async logout() {
    await this.clickUserMenu();
    await this.page.getByRole('menuitem', { name: /logout/i }).click();
  }

  async navigateToMenu(menuName: string) {
    const menu = await this.getMenuItem(menuName);
    await menu.click();
  }

  async isUserLoggedIn() {
    return await this.userMenu.isVisible({ timeout: 3000 }).catch(() => false);
  }
}