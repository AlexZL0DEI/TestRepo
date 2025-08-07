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

var refURL = pmiDomains.getURL('us', 'dev4');
var testURL = pmiDomains.getURL('us', 'prod');
//var folderName = 'smoke';
var folderName = 'smoke_hcp';
// var folderName = 'smoke_patient';
// var folderName = 'smoke_grv';

var languagePrefix = '/en-us/';
var sitemap = [
  'home',
  'about-us',
  'our-medications',
  'resources',
  'terms-use',
 'stability-calculator',
  'pregabalin-c-v',
  'pfizer-biontech-covid-19-vaccine',
  'pfizer-biontech-covid-19-vaccine?tab=faq',
  'benzonatate',
  'lyrica-cr',
  'patient/covid-19-mrna-vaccine-bnt162',
	'patient/our-medications',
	'patient/terms-use',
	'patient/contact-us',
	'patient/about-us',
	'diseases-conditions',
	'medical-request',
	'prevnar-13',
  'prevnar-13/dosage-admin',
	'patient/prevnar-13',
	'ibrance',
  'ibrance/warnings',
	'patient/ibrance',
	'bicillin-cr',
	'patient/bicillin-cr',
	'relpax',
	'patient/relpax',
	'diflucan',
	'patient/diflucan',
	'therapeutic-area/gastroenterology',
	'therapeutic-area/pain',
	'therapeutic-area/smoking-cessation',
	'therapeutic-area/rheumatology',
	'announcement/pfizer-outlines-five-point-plan-battle-covid-19',
	'announcement/tikosyn-drug-shortage-communication-supply-status',
	'how-should-I-take-chantix',
  'search/hcp/lyrica',
  'search/hcp/lyrica%20dose%20modification',
  'search/hcp/sutent cancer',
  'search/hcp/Ibrance',
  'search/hcp/Ibrance Alopecia',
  'search/hcp/Ibrance dosing',
  'search/hcp/Ibrnc',
  'search/hcp/Ibrans',
  'search/hcp/Ibrans dose',
  'search/hcp/Depo',
  'search/hcp/Cleocin',
  'search/hcp/Prevnar',
  'search/hcp/Prevnar stability',
  'search/hcp/dosing regimen',
  'search/hcp/Ibrance cardiomyopathy',
  'search/hcp/lyrica label',
  'search/hcp/lyrica pain',
  'search/hcp/lyrica pain diabet',
  'search/hcp/Ibrance financial assistance',
  'search/hcp/RELPAX microbiological specification',
  'search/hcp/lyrica dosing twice daily',
  'search/hcp/Ibrance What should I tell my healthcare provider',
  'search/hcp/Ibrance Website for Healthcare Professionals',
  'search/hcp/depo Website for Healthcare Professionals',
  'search/hcp/flagyl dosage and administration',
  'search/hcp/zyvox intravenous label',
];

var i = 0;
var path = '';
for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var languagePrefix = '/es-us/';
var sitemap = [
  'home',
  'patient/covid-19-mrna-vaccine-bnt162',
  'search/patient/lea esta hoja informativa para',
];

for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/us_' + folderName, scenarios);

module.exports = config;

