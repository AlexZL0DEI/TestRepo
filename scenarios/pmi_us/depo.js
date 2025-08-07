/**
 * @file
 * Test search scenarios for PMI redesign 2020.
 *
 * backstop reference --config=pmi_us_search_test_2020.js
 */

// Underscore is required to work with objects.
global._ = require('underscore');

var pmiBackstopHelper = require('../../_pmi_backstopjs_helper.js');
var pmiDomains = require('../../_pmi_domains.js');

var scenarios = [];

var refURL = pmiDomains.getURL('us', 'prod');
var testURL = pmiDomains.getURL('us', 'prod');

var languagePrefix = '/en-us/';

var sitemap = [
  'depo-provera',
  'depo-provera-ci-next-injection-date-calculator',
  'patient/depo-provera',
  'patient/depo-provera-ci-next-injection-date-calculator'
];

var scenarios = [];

for (var j = 0; j < sitemap.length; j++) {
  var path = sitemap[j];
  var pathLabel = path.replace('', '');

  var page = {
    label: pathLabel,
    path: languagePrefix + path,
  };
  scenarios.push(
    pmiBackstopHelper.createScenario(page, '', '', refURL, testURL)
  );
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/us_depo', scenarios);

module.exports = config;
