//README.md
# GitHub Repository Automation Framework

Read-only UI and API automation using TypeScript and Playwright.

## Application

https://github.com/microsoft/playwright

## API

https://api.github.com/repos/microsoft/playwright

## Technologies

- TypeScript
- Node.js
- Playwright Test
- Git
- GitHub

## Framework Features

- Page Object Model (POM)
- Reusable Components
- Custom Fixtures
- Hooks
- Centralized Test Data
- UI Automation
- REST API Testing
- UI/API Consistency Testing
- Network Mocking
- HTML Reporting

## Installation

```bash
npm install
npx playwright install chromium
```

## Execute Tests

```bash
npx playwright test
```

## Run Tests with Browser Visible

```bash
npx playwright test --headed
```

## View HTML Report

```bash
npx playwright show-report
```

## TypeScript Validation

```bash
npx tsc --noEmit
```

## Test Scenarios

| Test ID | Scenario |
|---|---|
| TC01 | Homepage title |
| TC02 | Homepage URL |
| TC03 | Repository search result |
| TC04 | Open repository |
| TC05 | Repository API |
| TC06 | UI/API consistency |
| TC07 | Network mocking |

## Scope

Read-only testing. No modifications are made to the target repository.

## Author

Giri