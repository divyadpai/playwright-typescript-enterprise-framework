# Enterprise Playwright Automation Framework
[![Playwright CI Pipeline](https://github.com/divyadpai/playwright-typescript-enterprise-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/divyadpai/playwright-typescript-enterprise-framework/actions/workflows/playwright.yml)

An enterprise-style test automation framework built using
Playwright, TypeScript, Page Object Model, and custom fixtures.

## Application Under Test

SauceDemo

https://www.saucedemo.com/

## Technology Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model
- Custom Playwright Fixtures
- dotenv
- Allure Reporting
- Playwright HTML Reporting
- GitHub Actions (planned)
- Cucumber BDD (planned)

## Framework Features

- Reusable Page Object Model
- Custom fixtures
- Environment configuration
- JSON-based test data
- Data-driven testing
- Positive and negative scenarios
- Structured logging
- Screenshots on failure
- Video recording on failure
- Playwright Trace Viewer
- HTML and Allure reporting

## Project Structure

src/
  config/
  data/
  fixtures/
  pages/
  types/
  utils/

tests/
  login.spec.ts
  products.spec.ts
  login-data.spec.ts
  invalid-login.spec.ts

## Prerequisites

- Node.js LTS
- npm
- Git

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/playwright-typescript-enterprise-framework.git
```

Navigate to the project:

```bash
cd playwright-typescript-enterprise-framework
```

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

## Environment Setup

Copy `.env.example` to `.env`.

Configure the required environment variables.

## Execute Tests

Run all tests:

```bash
npx playwright test
```

Run Chromium tests:

```bash
npx playwright test --project=chromium
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

## Reporting

Open Playwright HTML report:

```bash
npx playwright show-report
```

Generate Allure report:

```bash
npm run test:allure
```

Open Allure report:

```bash
npm run test:allure:open
```

## CI/CD

GitHub Actions integration is planned.

The pipeline will support:

- Pull request validation
- Automated test execution
- Scheduled regression testing
- Test report artifacts

## Future Enhancements

- Cucumber BDD integration
- API automation
- Cross-browser CI execution
- Advanced test reporting
- GitHub Actions integration

## Author

Divya Pai
