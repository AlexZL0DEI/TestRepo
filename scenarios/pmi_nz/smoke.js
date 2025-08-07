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

var refURL = pmiDomains.getURL('nz', 'prod');
var testURL = pmiDomains.getURL('nz', 'dev5');

 var folderName = 'smoke';
// var folderName = 'smoke_hcp';
// var folderName = 'smoke_patient';
//var folderName = 'smoke_grv';

var languagePrefix = '/en-nz/';

var sitemap = [
  'home',
  'about-us',
  'our-medications',
  'resources',
  'contact-us',
  'medical-request',
  'ibrance',
  'ibrance?tab=cmi',
  'sitemap',
  'search/hcp/storage dose enbrel',
  'search/hcp/Enbrel Store low',
  'search/hcp/Ibrance low temperature',
  'search/hcp/APOMINE SOLUTION FOR INFUSION ansser low',
  'search/hcp/BENEFIX order low',
  'search/hcp/Enbrel stability outside',
  'search/hcp/clozapine reports of rash',
  'search/hcp/CLOPINE country of manufacture',
  'patient',
  'patient/about-us',
  'patient/our-medications',
  'patient/contact-us',
  'patient/ibrance',
  'patient/ibrance?tab=pi',
  'search/patient/storage dose enbrel',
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

var config = pmiBackstopHelper.createBackstopJsConfig('data/nz_' + folderName, scenarios);

module.exports = config;
