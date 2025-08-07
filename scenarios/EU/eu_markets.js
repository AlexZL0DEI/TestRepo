// BackstopJS config for Northeast Bank static scenarios
module.exports = {
  id: 'northeast_bank_static',
  viewports: [
    {
      label: 'desktop',
      width: 1920,
      height: 1080
    },
    {
      label: 'mobile',
      width: 375,
      height: 812
    }
  ],
  scenarios: [
    {
      label: 'Personal Banking',
      url: 'https://nebdev.prod.acquia-sites.com/personal-banking',
      hideSelectors: [],
      removeSelectors: [],
      selectors: ['document'],
      delay: 500,
      misMatchThreshold: 0.1
    },
    {
      label: 'Business Banking - Savings',
      url: 'https://nebdev.prod.acquia-sites.com/business-banking/savings',
      hideSelectors: [],
      removeSelectors: [],
      selectors: ['document'],
      delay: 500,
      misMatchThreshold: 0.1
    }
  ],
  paths: {
    bitmaps_reference: 'backstop_data/bitmaps_reference',
    bitmaps_test: 'backstop_data/bitmaps_test',
    engine_scripts: 'backstop_data/engine_scripts',
    html_report: 'backstop_data/html_report',
    ci_report: 'backstop_data/ci_report'
  },
  report: ['browser'],
  engine: 'puppeteer',
  engineOptions: {
    args: ['--no-sandbox']
  },
  asyncCaptureLimit: 5,
  asyncCompareLimit: 50,
  debug: false,
  debugWindow: false
};
