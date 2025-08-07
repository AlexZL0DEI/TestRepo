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

var refURL = pmiDomains.getURL('se', 'dev4');
var testURL = pmiDomains.getURL('se', 'dev5');
var folderName = 'smoke';
// var folderName = 'smoke_hcp';
// var folderName = 'smoke_patient';
// var folderName = 'smoke_grv';

var languagePrefix = '/en-se/';
var sitemap = [
  'home',
  'about-us',
  'our-medications',
  'resources',
  'contact-us',
  'terms-use',
  'medical-request',
  'sitemap',
  'pfizer-biontech-covid-19-vaccine',
  'search/hcp/PREVENAR 13 temperature',
  'search/hcp/LYRICA dosage sample',
];

var i = 0;
var path = '';
for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var languagePrefix = '/se-se/';
var sitemap = [
  'patient',
  'patient/about-us',
  'patient/our-medications',
  'patient/resources',
  'patient/contact-us',
  'patient/medical-request',
  'patient/terms-use',
  'search/patient/PREVENAR 13 temperature',
  'search/patient/BAVENCIO utilisation',
];

for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/se_' + folderName, scenarios);

module.exports = config;
