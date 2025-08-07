/**
 * @file
 * Helper functions to generate backstopJS scenario structure for PMI tests.
 */

// Underscore is required to work with objects.
global._ = require('underscore');

// Load basic auth creds.
var pmiAuth = require("./_pmi_auth.js");

// Default backstopJS config.
// @see https://github.com/garris/BackstopJS
var defaultBackstopJsConfig = {
  // "id": "", // will be assigned per each test (later),
  // "viewpoints": [], // will be loaded later, @see
  // "scenarios": [], // will be add later, @see
  "debug" : false,
  "port" : 3001,
  "report" : [
    "CLI", "browser", "CI"
  ],
  // "engine" : "phantomjs",
  "engine": "puppeteer",
  "paths" : {
    "bitmaps_reference": "backstop_data/bitmaps_reference",
    "bitmaps_test": "backstop_data/bitmaps_test",
    "html_report": "backstop_data/html_report",
    "ci_report": "backstop_data/ci_report",
  },
  // PMI specific - ignore SSL error on non-production domains.
  "casperFlags": [
    "--ignore-ssl-errors=true",
    "--ssl-protocol=any",
  ],
  "onBeforeScript": "onBefore.js",
  "requireSameDimensions": false,
  "fileNameTemplate": '{scenarioIndex}_{scenarioLabel}',
  // "fileNameTemplate": '{scenarioLabel}',
  // Default: 10
  "asyncCaptureLimit": 3,
  // Default: 100
  "asyncCompareLimit": 20,
};

// Default scenario template, will be repeated & extended per page.
// ex. GLOBAL.defaultScenario
var defaultScenario = {
  "label": "Default label. Will be overwritten by pages[i].label",
  "selectors" : [
    "document"
  ],
  "hideSelectors": [],
  "removeSelectors": [],
  "delay" : 500,
  "misMatchThreshold" : 0.05, // Note - 0.1 is not enough.
  "requireSameDimensions": false,
  "onBeforeScript" : "",
  "onReadyScript" : "",
  "referenceUrl" : "Default reference URL. Will be overwritten by referenceDomain + pages[i].path",
  "url" : "Default test URL. Will be overwritten by testDomain + pages[i].path",
  "cookiePath": "backstop_data/engine_scripts/cookies.json",
};

// Medinfo specific - default removeSelectors (overlay).
// ex. GLOBAL.defaultRemoveSelectors
var defaultRemoveSelectors = [
  // Remove langing pop-up on desktop.
  // ".ui-dialog.landing-pop-up-wrapper",
  // ".ui-widget-overlay",
  // And also on mobile.
  // ".landing-pop-up.ui-dialog-content",
  // GHSH AU geo pop-up.
  // ".overlay",
  // ".switch-language-popup",
  // Captcha.
  ".captcha",
];

// Always hide these (inconsistent).
var defaultHideSelectors = [
  // Evidon pop-ups - not working, delayed load.
  "#_evidon_banner",
  "#_evh-button",
  // Chatbot.
  '#pfe-chatbot-placeholder',
];

// BackstopJS viewports (breakpoints).
var defaultViewports = [
  {
    "width" : 1280,
    "height" : 1080,
    "name" : "desktop"
  },
  {
    "name": "ipad_land",
    "width": 1024,
    "height": 768
  },
  {
    "name": "nexus_land",
    "width": 800,
    "height": 1280
  },
  {
    "name": "ipad_port",
    "width": 768,
    "height": 1024
  },
  {
    "name": "iphone6",
    "width": 375,
    "height": 667
  }
];

// Generate structure for the standard Backstop scenario.
// ex. GLOBAL.createScenario
var createScenario = function(page, labelPrefix, labelSuffix, referenceDomain, testDomain) {
  var scenario = _.extend({}, defaultScenario, {
    "label": labelPrefix + page.label + labelSuffix,
    "referenceUrl" : referenceDomain + page.path,
    "url" : testDomain + page.path,
	  "hideSelectors": defaultHideSelectors,
    "removeSelectors": defaultRemoveSelectors,
    "onReadyScript" : "onReady.js",
  });
  if ("removeSelectors" in page) {
    scenario.removeSelectors = page.removeSelectors;
  }
  if ("selectors" in page) {
    scenario.selectors = page.selectors;
  }
  if ("onReadyScript" in page) {
    scenario.onReadyScript = page.onReadyScript;
  }
  return scenario;
}

// New.
var createSimpleScenario = function(path, referenceDomain, testDomain) {
  var page = {
    label: path,
    path: path,
    onReadyScript: "onReady.js"
  };
  if (path == '' || path == '/') {
    page.label = 'homepage';
  }
  return createScenario(page, '', '', referenceDomain, testDomain);
}

var createArticleScenario = function(path, referenceDomain, testDomain) {
  var page = {
    label: path,
    path: path,
	selectors: [
	  'article.full'
	]
  };
  if (path == '' || path == '/') {
    page.label = 'homepage';
  }
  return createScenario(page, '', '', referenceDomain, testDomain);
}

// GLOBAL.loginScenario
var createDrupalLoginScenario = function(referenceDomain, testDomain, name, pass) {
  var scenario = _.extend({}, defaultScenario, {
    "label": 'Drupal login',
    "referenceUrl" : referenceDomain + '/user/support-login?1',
    "url" : testDomain + '/user/support-login?1',
    "onReadyScript" : "drupalLogin.js",
    "drupalLoginUserName": name,
    "drupalLoginUserPass": pass,
  });
  return scenario;
}

var createSelfLoginScenario = function(authpath, referenceDomain, testDomain) {
  var scenario = _.extend({}, defaultScenario, {
    "label": 'Self Login',
    "referenceUrl" : referenceDomain + authpath,
    "url" : testDomain + authpath,
    "delay": 1000,
    "onReadyScript" : "selfLogin.js",
  });
  return scenario;
}

// GLOBAL.grvPopup
var createGRVPopupScenario = function(labelPrefix, referenceDomain, testDomain) {
  var scenario = _.extend({}, defaultScenario, {
    "label": labelPrefix + 'Drupal login',
    "referenceUrl" : referenceDomain,
    "url" : testDomain,
    "onReadyScript" : "grvPopup.js",
  });
  return scenario;
}

// GLOBAL.searchScenario
var createSearchScenario = function(labelPrefix, referenceDomain, testDomain, medication, keywords) {
  var scenario = _.extend({}, defaultScenario, {
    "label": labelPrefix + 'Search',
    "referenceUrl" : referenceDomain,
    "url" : testDomain,
    "onReadyScript" : "pmiSearch.js",
    medication: medication,
    keywords: keywords,
  });
  return scenario;
}

// GLOBAL.nullSearchScenario
var createNullSearchScenario = function(labelPrefix, referenceDomain, testDomain, medication) {
  return createSearchScenario(labelPrefix, referenceDomain, testDomain, medication, 'nullsearch');
}

// GLOBAL.externalLinkScenario
var createExternalLinkScenario = function(page, labelPrefix, referenceDomain, testDomain) {
  var scenario = _.extend({}, defaultScenario, {
    "label": labelPrefix + 'You are leaving (external link)',
    "referenceUrl" : referenceDomain + page,
    "url" : testDomain + page,
    "onReadyScript" : "pmiExternalLink.js",
  });
  return scenario;
}

// GLOBAL.feedbackScenario
var createFeedbackScenario = function(page, labelPrefix, referenceDomain, testDomain) {
  var scenario = _.extend({}, defaultScenario, {
    "label": labelPrefix + ' Feedback',
    "referenceUrl" : referenceDomain + page,
    "url" : testDomain + page,
    "onReadyScript" : "pmiFeedback.js",
  });
  return scenario;
}

// GLOBAL.grvLoginScenario - work in progress.
var createGrvLoginScenario = function(labelPrefix, referenceDomain, testDomain, email, pass) {
  var scenario = _.extend({}, defaultScenario, {
    "label": labelPrefix + 'GRV login screen',
    "referenceUrl" : referenceDomain,
    "url" : testDomain,
    "onReadyScript" : "grvLogin.js",
    "email": email,
    "pass": pass
  });
  return scenario;
}

var createBackstopJsConfig = function (id, scenarios) {
  var viewports = defaultViewports;
  // Limit viewpoint to speed up regression.
  if (pmiAuth.regressionLevel >= 1) {
    // Run only one breakpoint (desktop).
    viewports = [ viewports[0] ];
  }
  // Limit scenarios to speed up regression. Smoke test.
  if (pmiAuth.regressionLevel >= 2) {
    scenarios = [scenarios[0]];
  }
  var config = _.extend({}, defaultBackstopJsConfig, {
    "id": id,
    "scenarios": scenarios,
    "viewports" : viewports,
  });

  // Make sure test results are stored in unique folder.
  var resultFolders = [
    'bitmaps_reference',
    'bitmaps_test',
    'html_report',
    'ci_report',
  ];
  for (var i = 0; i < resultFolders.length; i++) {
    config.paths[resultFolders[i]] = 'backstop_data/' + id.toLowerCase() + '/' + resultFolders[i];
  }
  // console.log(config);

  return config;
};

// Example use case: compare PMI US local with prod (reference).
// @code
// var pmiBackstopHelper = require('_pmi_backstopjs_helper.js');
// var scenarios;
// var prodURL = 'https://www.pfizermedicalinformation.com';
// var localURL = 'http://us.medinfo.docksal';
// var path = '/en-us'
// scenarios[0] = pmiBackstopHelper.createSimpleScenario(path, localURL, prodURL);
// var page1 = {
//   label: "Home page",
//   path: path,
// };
// scenarios[1] = pmiBackstopHelper.createScenario(page1, 'PMI US', '1', localURL, prodURL);
// @endcode
module.exports = {
  defaultScenario: defaultScenario,
  defaultRemoveSelectors: defaultRemoveSelectors,
  defaultHideSelectors: defaultHideSelectors,
  createScenario: createScenario,
  createSimpleScenario: createSimpleScenario,
  createDrupalLoginScenario: createDrupalLoginScenario,
  createGRVPopupScenario: createGRVPopupScenario,
  createSearchScenario: createSearchScenario,
  createNullSearchScenario: createNullSearchScenario,
  createExternalLinkScenario: createExternalLinkScenario,
  createFeedbackScenario: createFeedbackScenario,
  createBackstopJsConfig: createBackstopJsConfig,
  createGrvLoginScenario: createGrvLoginScenario,
  createSelfLoginScenario: createSelfLoginScenario,
}
