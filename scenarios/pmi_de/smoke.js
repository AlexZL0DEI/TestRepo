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

var refURL = pmiDomains.getURL('de', 'dev4');
var testURL = pmiDomains.getURL('de', 'dev5');
 var folderName = 'de_smoke';
// var folderName = 'de_smoke_hcp';
// var folderName = 'de_smoke_patient';
//var folderName = 'de_smoke_grv';

var languagePrefix = '/de-de/';
var sitemap = [
  'home',
  'über-uns',
  'our-medications',
  'resources',
  'contact-us',
  'medical-request',
  'sitemap',
  'patient',
  'patient/über-uns',
  'patient/resources',
  'search/hcp',
  'search/hcp/PREVENAR 13 stability',
  'search/hcp/IBRANCE chronic',
  'search/hcp/IBRANCE availability',
  'search/hcp/TREVILOR RETARD elderly ',
  'search/hcp/PREVENAR 13',
  'search/hcp/INFLECTRA obese',
  'search/hcp/lorazepam - TAVOR Differences between Lorazepam Tablets and Lorazepam Expidet Tablets',
  'search/hcp/VYNDAQEL Bioequivalence',
  'search/hcp/NORVASC Pharmacokinetics',
  'search/hcp/enbrel use during pregnancy',
  'search/hcp/STAQUIS trials',
  'search/patient',
];

var i = 0;
var path = '';
for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/' + folderName, scenarios);

module.exports = config;
