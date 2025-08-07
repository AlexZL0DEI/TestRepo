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

var refURL = pmiDomains.getURL('covid', 'prod');
var testURL = pmiDomains.getURL('covid', 'prod');
//var folderName = 'covid_smoke';
var folderName = 'covid_smoke_hcp';
// var folderName = 'covid_smoke_patient';
// var folderName = 'covid_smoke_grv';

var sitemap = [
  '/pmi/home',
  '/en-sg/covid-19-mrna-vaccine-bnt162',
  
'/fr-fr/pfizer-biontech-covid-19-vaccine',
'/en-fr/pfizer-biontech-covid-19-vaccine',
'/en-ca/pfizer-biontech-covid-19-vaccine', 
'/fr-ca/pfizer-biontech-covid-19-vaccine',
'/es-us/patient/covid-19-mrna-vaccine-bnt162',	
'/en-us/pfizer-biontech-covid-19-vaccine',	
'/en-gb/covid-19-mrna-vaccine-bnt162',
'/es-us/patient/covid-19-mrna-vaccine-bnt162',	
'/en-no/pfizer-biontech-covid-19-vaccine',
'/en-no/patient/covid-19-mrna-vaccine-bnt16',	
'/en-nz/pfizer-biontech-covid-19-vaccine',
'/en-nz/patient/pfizer-biontech-covid-19-vaccine',	
'/en-za/covid-19-mrna-vaccine-bnt162',
'/en-au/patient/pfizer-biontech-covid-19-vaccine',	
'/en-au/pfizer-biontech-covid-19-vaccine',	
'/en-gulf/covid-19-mrna-vaccine-bnt162',
'/en-sa/covid-19-mrna-vaccine-bnt162',

  // 'en-jo/covid-19-mrna-vaccine-bnt162',
  // 'en-lb/covid-19-mrna-vaccine-bnt162',
  // 'en-my/covid-19-mrna-vaccine-bnt162',
  // 'en-vn/covid-19-mrna-vaccine-bnt162',
];

var i = 0;
var path = '';
for (var j = 0; j < sitemap.length; j++) {
  path = sitemap[j] + '?1';
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/' + folderName, scenarios);

module.exports = config;
