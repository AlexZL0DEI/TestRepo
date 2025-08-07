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

var refURL = pmiDomains.getURL('us', 'prod');
var testURL = pmiDomains.getURL('us', 'prod');

var languagePrefix = '/en-us/';

var sitemap = [
  "congress-materials",
  "congress-materials?ctab=tab-2",
  "congress-materials?ctab=tab-1",
  "congress-materials/congress/asco-gu-2020",
  "congress-materials/congress/aacr-2020",
  "congress-materials/congress/asco-2020",
  "congress-materials/congress/esmo-2020",
  "congress-materials/congress/ash-2019",
  "congress-materials/congress/eha-2020",
  "congress-materials/congress/sabcs-2019",
  "congress-materials/congress/wclc-2019",
  "congress-materials/congress/sabcs-2019?page=1",
  "congress-materials/ta/oncology",
  "congress-materials/ta/oncology/breast-cancer",
  "congress-materials/ta/oncology/colorectal-cancer",
  "congress-materials/ta/oncology/hematology",
  "congress-materials/ta/oncology/lung-cancer",
  "congress-materials/ta/oncology/prostate-cancer",
  "congress-materials/ta/oncology/prostate-cancer?page=1",
  "congress-materials/ta/oncology/renal-cell-carcinoma",
  "congress-materials/ta/oncology/skin-cancer",
  "congress-materials/ta/oncology/urothelial-cancer",
  "congress-materials/ta/oncology/othermulti-tumor",
];

var scenarios = [];

for (var j = 0; j < sitemap.length; j++) {
  var path = sitemap[j];
  var pathLabel = path.replace('', '');

  var page = {
    label: pathLabel,
    path: languagePrefix + path,
  };
  scenarios.push(
    pmiBackstopHelper.createScenario(page, '', '', refURL, testURL)
  );
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/us_congress', scenarios);

module.exports = config;
