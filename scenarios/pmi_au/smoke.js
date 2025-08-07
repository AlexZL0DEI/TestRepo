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

var refURL = pmiDomains.getURL('au', 'dev4');
var testURL = pmiDomains.getURL('au', 'dev5');

 var folderName = 'smoke';
// var folderName = 'smoke_hcp';	
// var folderName = 'smoke_patient';
//var folderName = 'smoke_grv';

var languagePrefix = '/en-au/';

var sitemap = [
  'home',
  'about-us',
  'our-medications',
  'resources',
  'contact-us',
  'pfizer-biontech-covid-19-vaccine',
  'medical-request',
  'temperature-stability-tool',
  'sitemap',
  'lyrica-0?tab=cmi',
  'bicillin-l',
  'search/hcp/LYRICA dosage sample',
  'search/hcp/PREVENAR 13 stability',
  'patient/bicillin-l',
  'patient',
  'patient/about-us',
  'patient/our-medications',
  'patient/contact-us',
  'patient/pfizer-biontech-covid-19-vaccine',
  'patient/medical-request',
  'patient/palbociclib',
  'patient/benefix?tab=pi',
  'search/patient/PREVENAR 13 stability',
  'search/patient/benefix dosage sample',
];

var scenarios = [];

for (var j = 0; j < sitemap.length; j++) {
  var page = {
    label: sitemap[j],
    path: languagePrefix + sitemap[j],
  };
  scenarios.push(
    pmiBackstopHelper.createScenario(page, '', '', refURL, testURL)
  );
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/au_' + folderName, scenarios);

module.exports = config;
