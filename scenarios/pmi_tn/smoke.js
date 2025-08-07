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

var refURL = pmiDomains.getURL('tn', 'prod');
var testURL = pmiDomains.getURL('tn', 'dev5');
 var folderName = 'smoke';
// var folderName = 'smoke_hcp';
// var folderName = 'smoke_patient';
//var folderName = 'smoke_grv';

var languagePrefix = '/en-tn/';
var sitemap = [
  'home',
  'about-us',
  'our-medications',
  'resources',
  'contact-us',
  'medical-request',
  'terms-use',
  'privacy',
  'sitemap',
  'pfizer-biontech-covid-19-vaccine',
  'search/hcp/Enbrel coronavirus',
  'search/hcp/PREVENAR 13 stability',
  'search/hcp/INLYTA proteinuria',
  'stability-calculator',
  'patient',
  'patient/about-us',
  'patient/terms-use',
  'patient/privacy',
  'patient/medical-request',
  'search/patient',
];

var i = 0;
var path = '';
for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var languagePrefix = '/fr-tn/';
var sitemap = [
  'home',
  'a-propos',
  'rcp-et-notices',
  'ressources',
  'contactez-nous',
  'question-m%C3%A9dicale',
  'termes-dutilisation',
  'confidentialite',
  'plan-du-site',
  'pfizer-biontech-covid-19-vaccine',
  'search/hcp/Enbrel coronavirus',
  'search/hcp/PREVENAR 13 stability',
  'search/hcp/INLYTA proteinuria',
  'calculateur-de-stabilite',
  'patient',
  'patient/a-propos',
  'patient/termes-dutilisation',
  'patient/confidentialite',
  'patient/medical-request',
  'search/patient',
];

for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/tn_' + folderName, scenarios);

module.exports = config;
