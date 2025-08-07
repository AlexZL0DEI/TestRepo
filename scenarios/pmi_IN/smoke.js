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

var refURL = pmiDomains.getURL('in', 'dev4');
var testURL = pmiDomains.getURL('in', 'prod');
var folderName = 'anonymous';
 //var folderName = 'grv';
// var folderName = 'self-hcp';
// var folderName = 'patient';


var languagePrefix = '/en-in/';

var sitemap = [

  "home",
  "about-us",
  "our-medications",
  //"publications-update"
  "resources",
  "congress-materials",
  "congress-materials/ta/rare-disease",
  "congress-materials/ta/rare-disease/hemophilia",
  "contact-us",
  "medical-request",
  "terms-use",
  "storage-and-handling-tool",
  "sitemap",
  "search/hcp/Enbrel coronavirus",
  "patient",
  
];

var i = 0;
var path = '';
for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/in_smoke', scenarios);

module.exports = config;
