# Airline Website Automation Testing

This project contains Playwright automation tests for the airline booking website hosted at `http://xperion1.centralindia.cloudapp.azure.com:3002/`.

## Project Structure

```
├── package.json              # Project dependencies and scripts
├── playwright.config.js      # Playwright configuration
├── tests/                    # Test files
│   ├── homepage.spec.js      # Homepage functionality tests
│   ├── flights.spec.js       # Flights page tests
│   ├── destinations.spec.js  # Destinations page tests
│   ├── deals.spec.js         # Deals page tests
│   ├── navigation.spec.js    # Cross-page navigation tests
│   └── search-functionality.spec.js # Flight search functionality tests
└── README.md                 # This file
```

## Features Tested

### Pages Covered
- **Homepage** (`/`) - Main landing page with flight search
- **Flights** (`/flights`) - Flight booking and search functionality
- **Destinations** (`/destinations`) - Destination exploration features
- **Deals** (`/deals`) - Special offers and promotional content

### Test Categories

1. **Page Load Tests** - Verify pages load correctly with proper timeouts
2. **Flight Search Tests** - Comprehensive testing of search functionality
3. **Navigation Tests** - Cross-page navigation and consistency
4. **Form Validation** - Input validation and user interactions
5. **UI Element Tests** - Button clicks, form fills, and visibility checks

### Best Practices Implemented

- ✅ **Element Visibility Checks** - All interactions verify element visibility first
- ✅ **Increased Timeouts** - Extended timeouts for network operations (60s navigation, 30s actions)
- ✅ **Robust Selectors** - Using semantic selectors (roles, labels) for reliability
- ✅ **Explicit Waits** - Proper wait strategies for dynamic content loading
- ✅ **Error Handling** - Graceful handling of network delays and element loading

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run specific test file
```bash
npx playwright test tests/homepage.spec.js
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests with UI mode
```bash
npm run test:ui
```

### View test report
```bash
npm run test:report
```

## Test Configuration

### Browsers Tested
- Chromium (Desktop)
- Firefox (Desktop)
- WebKit/Safari (Desktop)
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

### Timeouts
- **Test Timeout**: 60 seconds
- **Action Timeout**: 30 seconds
- **Navigation Timeout**: 60 seconds
- **Expect Timeout**: 10 seconds

### Retry Strategy
- **Local Development**: 0 retries
- **CI Environment**: 2 retries

## Test Data and Scenarios

### Flight Search Scenarios
- Round trip bookings
- One-way flights
- Multiple passenger counts (1-4+)
- Different cabin classes (Economy, Premium, Business, First)
- Promo code applications
- Date validations (past/future dates)

### Navigation Scenarios
- Cross-page navigation consistency
- Header/footer element persistence
- Mobile app promotion links
- Authentication and booking management links

### Form Validation Scenarios
- Required field validation
- Date range validation
- Passenger count limits
- Promo code format validation

## Debugging and Troubleshooting

### Common Issues

1. **Network Timeouts**
   - Tests include extended timeouts for the target server
   - Use `waitUntil: 'networkidle'` for better reliability

2. **Element Not Found**
   - All selectors use semantic approaches (roles, labels)
   - Increased wait times for dynamic content

3. **Flaky Tests**
   - Explicit waits before interactions
   - Visibility checks before clicking
   - Multiple fallback selector strategies

### Debug Commands

```bash
# Run single test with debug
npx playwright test tests/homepage.spec.js --debug

# Run with trace viewer
npx playwright test --trace on

# Generate and show report
npx playwright test --reporter=html
npx playwright show-report
```

## Continuous Integration

The configuration is optimized for CI environments:
- Reduced parallelism on CI
- Automatic retries on failure
- Comprehensive reporting
- Screenshot and video capture on failures

## Contributing

1. Follow the existing test structure
2. Use semantic selectors (roles, labels)
3. Include proper waits and timeouts
4. Add descriptive test names and comments
5. Verify tests work across all configured browsers

## Test Results and Reporting

Tests generate:
- HTML reports with screenshots
- Trace files for debugging
- Videos of failed tests
- Screenshots on failures

All artifacts are stored in `test-results/` and `playwright-report/` directories.

## Support

For issues with:
- **Test failures**: Check the HTML report and traces
- **Setup problems**: Verify Node.js and Playwright installation
- **Network issues**: Confirm target server accessibility
- **Browser issues**: Run `npx playwright install` to update browsers