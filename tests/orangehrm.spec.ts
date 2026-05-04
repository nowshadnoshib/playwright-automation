import { test, expect } from '../fixtures/base.fixture';

test.describe('OrangeHRM Authentication & Navigation', () => {
  
  test('Successful Login with Env Credentials', async ({ loginPage, dashboardPage }) => {
    // 1. Navigate and Login using variables from .env
    await loginPage.goto();
    await loginPage.login(
      process.env.ORANGE_USERNAME!, 
      process.env.ORANGE_PASSWORD!
    );

    // 2. Assertion: Verify Dashboard Title
    await expect(dashboardPage.breadcrumbTitle).toHaveText('Dashboard');
  });

  test('Navigate to Admin Module', async ({ loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.login(process.env.ORANGE_USERNAME!, process.env.ORANGE_PASSWORD!);
    
    // Click 'Admin' menu item
    const adminMenu = await dashboardPage.getMenuItem('Admin');
    await adminMenu.click();

    // Verify Navigation
    await expect(dashboardPage.breadcrumbTitle).toHaveText('Admin');
  });

  test('Navigate to PIM Module', async ({ loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.login(process.env.ORANGE_USERNAME!, process.env.ORANGE_PASSWORD!);

    // Navigate to PIM module
    const pimMenu = await dashboardPage.getMenuItem('PIM');
    await pimMenu.click();
    await expect(dashboardPage.breadcrumbTitle).toContainText('PIM');
  });

  test('Navigate to Recruitment Module', async ({ loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.login(process.env.ORANGE_USERNAME!, process.env.ORANGE_PASSWORD!);

    // Navigate to Recruitment
    const recruitmentMenu = await dashboardPage.getMenuItem('Recruitment');
    await recruitmentMenu.click();

    // Verify Navigation
    await expect(dashboardPage.breadcrumbTitle).toContainText('Recruitment');
  });

  test('Navigate to Leave Module', async ({ loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.login(process.env.ORANGE_USERNAME!, process.env.ORANGE_PASSWORD!);

    // Navigate to Leave
    const leaveMenu = await dashboardPage.getMenuItem('Leave');
    await leaveMenu.click();

    // Verify Navigation
    await expect(dashboardPage.breadcrumbTitle).toContainText('Leave');
  });

  test('Navigate Through Multiple Modules in Sequence', async ({ loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.login(process.env.ORANGE_USERNAME!, process.env.ORANGE_PASSWORD!);

    // Navigate to Admin
    let menu = await dashboardPage.getMenuItem('Admin');
    await menu.click();
    await expect(dashboardPage.breadcrumbTitle).toHaveText('Admin');

    // Navigate to PIM
    menu = await dashboardPage.getMenuItem('PIM');
    await menu.click();
    await expect(dashboardPage.breadcrumbTitle).toContainText('PIM');

    // Navigate back to Admin
    menu = await dashboardPage.getMenuItem('Admin');
    await menu.click();
    await expect(dashboardPage.breadcrumbTitle).toHaveText('Admin');
  });
});