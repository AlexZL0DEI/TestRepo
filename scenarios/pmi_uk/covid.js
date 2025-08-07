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

var refURL = pmiDomains.getURL('uk', 'dev4');
var testURL = pmiDomains.getURL('uk', 'prod');

var languagePrefix = '/en-gb/';

var sitemap = [
  "",
  "covid-19-mrna-vaccine-bnt162",
];

var scenarios = [];

for (var j = 0; j < sitemap.length; j++) {
  var path = sitemap[j];
  var pathLabel = path.replace('?1', '');

  var page = {
    label: pathLabel,
    path: languagePrefix + path,
  };
  scenarios.push(
    pmiBackstopHelper.createScenario(page, '', '', refURL, testURL)
  );
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/uk_covid', scenarios);

module.exports = config;
