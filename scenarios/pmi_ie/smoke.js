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

var refURL = pmiDomains.getURL('ie', 'dev4');
var testURL = pmiDomains.getURL('ie', 'stage');
var folderName = 'smoke';
// var folderName = 'smoke_hcp';
// var folderName = 'smoke_patient';
// var folderName = 'smoke_grv';

var languagePrefix = '/en-ie/';
var sitemap = [
  "home",
  "contact-us",
  "about-us",
  "our-medication",
  "resources",
  "congress-materials",
  "chat-live",
  "medical-enquiry",
  "terms-use",
  "stability-calculator",
  "ingredient-and-allergen-checker",
  "announcement/comirnaty",
  "covid-19-mrna-vaccine-bnt162",
  "search/hcp/Enbrel coronavirus",
  "sitemap",
  "gate",
  "patient",
  "general-public/terms-use",
  "patient/about-us",
  "patient/contact-us",
  "patient/medical-enquiry",
  "prevenar-13",
];

var i = 0;
var path = '';
for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}



var config = pmiBackstopHelper.createBackstopJsConfig('data/ie_' + folderName, scenarios);

module.exports = config;
