# Playwright Automation - OrangeHRM Testing

A comprehensive end-to-end test automation suite for OrangeHRM using Playwright, built with TypeScript and Page Object Model pattern.

## 📋 Project Overview

This project demonstrates modern test automation best practices with:
- **Page Object Model (POM)** architecture for maintainable tests
- **Custom Fixtures** for reusable test setup
- **Environment Variables** for configuration management
- **Multi-browser Testing** (Chrome, Firefox, Safari)
- **HTML Reporting** with detailed test results
- **TypeScript** for type-safe test code

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm (v7 or higher)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd playwright_automation
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your credentials
```

## 🧪 Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see browser)
```bash
npx playwright test --headed
```

### Run tests in debug mode
```bash
npx playwright test --debug
```

### Run tests in UI mode (interactive)
```bash
npx playwright test --ui
```

### Run specific test file
```bash
npx playwright test tests/orangehrm.spec.ts
```

### Run tests for a specific browser
```bash
npx playwright test --project=chromium
```

### Generate and view HTML report
```bash
npm test
npx playwright show-report
```

## 📁 Project Structure

```
playwright_automation/
├── fixtures/
│   └── base.fixture.ts          # Custom fixtures for page objects
├── pages/
│   ├── login.page.ts            # Login page object model
│   └── dashboard.page.ts        # Dashboard page object model
├── tests/
│   └── orangehrm.spec.ts        # Test scenarios
├── playwright.config.ts         # Playwright configuration
├── package.json                 # Project dependencies
├── .env                         # Environment variables (git ignored)
├── .env.example                 # Environment variables template
└── tsconfig.json               # TypeScript configuration
```

## 🧬 Test Scenarios

The test suite covers the following scenarios across 3 browsers (18 total tests):

1. **Successful Login with Environment Credentials** - Verifies login functionality using credentials from .env
2. **Navigate to Admin Module** - Tests navigation to the Admin section
3. **Navigate to PIM Module** - Tests navigation to Personnel Information Management
4. **Navigate to Recruitment Module** - Tests navigation to Recruitment section
5. **Navigate to Leave Module** - Tests navigation to Leave management
6. **Navigate Through Multiple Modules in Sequence** - Tests complex multi-step navigation

## 🏗️ Architecture

### Page Object Model (POM)
Each page is represented as a class with:
- **Locators**: Defined as readonly properties for element references
- **Methods**: Encapsulate user interactions (click, type, navigate)
- **Assertions**: Separated from test logic

#### LoginPage
- `goto()` - Navigate to login page
- `login(user, pass)` - Perform login action
- `hasErrorMessage()` - Check for error alerts
- `clearCredentials()` - Clear input fields

#### DashboardPage
- `getMenuItem(name)` - Get menu item by name
- `getDashboardTitle()` - Get current page title
- `getMenuItemCount()` - Count available menu items
- `navigateToMenu(name)` - Navigate to a specific menu
- `logout()` - Perform logout action
- `isUserLoggedIn()` - Check login state

### Fixtures
Custom fixtures extend Playwright's built-in fixtures with page objects:
```typescript
type MyFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
};
```

## ⚙️ Configuration

### Environment Variables (.env)
```
BASE_URL=https://opensource-demo.orangehrmlive.com/
ORANGE_USERNAME=Admin
ORANGE_PASSWORD=admin123
```

### Playwright Config
- **testDir**: `./tests`
- **fullyParallel**: Enabled for faster execution
- **workers**: Auto on local, 1 on CI
- **reporter**: HTML report generation
- **trace**: On first retry for debugging
- **browsers**: Chromium, Firefox, WebKit

## 📊 Test Report

After running tests, view the HTML report:
```bash
npx playwright show-report
```

Reports include:
- Test execution timeline
- Screenshots on failure
- Video recordings on failure
- Detailed error messages

## 🛠️ Development

### Add New Tests

1. Create test file in `tests/` directory
2. Use custom fixtures from `base.fixture.ts`
3. Follow existing test structure

Example:
```typescript
import { test, expect } from '../fixtures/base.fixture';

test('New test scenario', async ({ loginPage, dashboardPage }) => {
  await loginPage.goto();
  await loginPage.login('user', 'pass');
  await expect(dashboardPage.breadcrumbTitle).toHaveText('Dashboard');
});
```

### Add New Page Objects

1. Create new file in `pages/` directory
2. Extend with locators and methods
3. Add to fixtures in `fixtures/base.fixture.ts`

## 🐛 Debugging

### Run in Debug Mode
```bash
npx playwright test --debug
```

### Inspect Elements
Use Playwright Inspector to inspect elements interactively.

### View Traces
Traces are automatically recorded for failed tests in `test-results/` directory.

## 📝 Best Practices

- ✅ Use Page Object Model for maintainability
- ✅ Separate test logic from element selectors
- ✅ Use environment variables for sensitive data
- ✅ Add descriptive test names
- ✅ Include comments for complex scenarios
- ✅ Keep tests independent and isolated
- ✅ Use explicit waits with timeouts

## 🚀 CI/CD Integration

The project is ready for CI/CD pipelines. Configuration supports:
- Parallel execution on CI
- Automatic retries on failures
- HTML report generation
- Browser compatibility testing

## 📜 License

ISC

## 👤 Author

Portfolio Project - Automation Testing

---

**Last Updated**: May 2026
