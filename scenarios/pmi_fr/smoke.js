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

var refURL = pmiDomains.getURL('fr', 'prod');
var testURL = pmiDomains.getURL('fr', 'dev5');
 var folderName = 'smoke';
// var folderName = 'smoke_hcp';
// var folderName = 'smoke_patient';
//var folderName = 'smoke_grv';

var languagePrefix = '/en-fr/';
var sitemap = [
  'home',
  'about-us',
  'our-medications',
  'resources',
  'contact-us',
  'medical-request',
  'terms-and-conditions-of-use',
  'sitemap',
  'search/hcp/Enbrel coronavirus',
  'patient',
  'patient/about-us',
  'patient/terms-and-conditions-of-use',
  'search/hcp/PREVENAR 13 stability',
  'search/hcp/IBRANCE blurred vision',
  'search/hcp/Enbrel coronavirus',
  'search/hcp/tolterodine tartrate - DETRUSITOL opening capsules',
  'search/hcp/EFFEXOR LP elderly',
  'search/hcp/INLYTA proteinuria',
  'stability-calculator',
];

var i = 0;
var path = '';
for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var languagePrefix = '/fr-fr/';
var sitemap = [
  'home',
  'a-propos',
  'rcp-et-notices',
  'ressources',
  'contactez-nous',
  'question-médicale',
  'conditions-generales-d-utilisation',
  'plan-du-site',
  'search/hcp/physical stability',
  'search/hcp/Enbrel chronic',
  'search/hcp/DEBRIDAT maximum dosage',
  'patient',
  'patient/a-propos',
  'patient/conditions-generales-d-utilisation',
  'calculateur-de-stabilite',
];

for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/fr_' + folderName, scenarios);

module.exports = config;
