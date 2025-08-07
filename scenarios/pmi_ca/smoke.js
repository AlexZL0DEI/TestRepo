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

var refURL = pmiDomains.getURL('ca', 'prod');
var testURL = pmiDomains.getURL('ca', 'dev5');
 var folderName = 'smoke';
// var folderName = 'smoke_hcp';
// var folderName = 'smoke_patient';
//var folderName = 'smoke_grv';

var languagePrefix = '/en-ca/';
var sitemap = [
  'home',
  'about-us',
  'our-medications',
  'resources',
  'terms-use',
  'privacy',
  'contact',
  'medical-request',
  'stability-calculator',
  'pfizer-biontech-covid-19-vaccine',
  'search/hcp/PREVNAR 13 temperature',
  'search/hcp/LYRICA dosage sample',
  'patient',
  'patient/about-us',
];

var i = 0;
var path = '';
for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var languagePrefix = '/fr-ca/';
var sitemap = [
  'home',
  'about-us',
  'monographie-de-produit',
  'ressources',
  'termes-dutilisation',
  'confidentialite',
  'communiquez-avec-nous',
  'demande-information-pharmaceutique',
  'calculateur-stabilite',
  'pfizer-biontech-covid-19-vaccine',
  'search/hcp/PREVNAR 13 temperature',
  'search/hcp/LYRICA dosage sample',
  'search/hcp/PREVNAR 13 stabilité',
  'patient',
  'patient/about-us',
];

for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/ca_' + folderName, scenarios);

module.exports = config;
