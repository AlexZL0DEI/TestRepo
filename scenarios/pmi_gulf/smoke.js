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

var refURL = pmiDomains.getURL('gulf', 'dev4');
var testURL = pmiDomains.getURL('gulf', 'prod');
var folderName = 'anonymous';
 //var folderName = 'grv';
// var folderName = 'self-hcp';
// var folderName = 'patient';


var languagePrefix = '/en-gulf/';

var sitemap = [

  "home",
  "about-us",
  "our-medications",
  "resources",
  "congress-materials",
  "congress-materials?ctab=tab-2",
  "congress-materials/ta/oncology",
  "contact-us",
  "publication-update",
  "medical-request",
  "terms-use",
  "sitemap",
  "covid-19-mrna-vaccine-bnt162",
  "storage-and-handling-tool",
  "sitemap",
  "search/hcp/Enbrel coronavirus",
  "patient",
  "patient/about-us",
  
];

var i = 0;
var path = '';
for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/gulf_smoke', scenarios);

module.exports = config;
