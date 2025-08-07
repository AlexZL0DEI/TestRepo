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

var refURL = pmiDomains.getURL('afme', 'dev5');
var testURL = pmiDomains.getURL('afme', 'prod');
// var folderName = 'smoke';
var folderName = 'smoke_hcp';
// var folderName = 'smoke_patient';
// var folderName = 'smoke_grv';

var languagePrefix = '/en-afme/';
var sitemap = [
  'home',
  'covid19-mrna-vaccine-bnt162',
];

var i = 0;
var path = '';
for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var languagePrefix = '/fr-afme/';
var sitemap = [
  'home',
  'covid19-mrna-vaccine-bnt162',
];

for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/afme_' + folderName, scenarios);

module.exports = config;
