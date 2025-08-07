/**
 * @file
 * Simple test case: India.
 *
 * backstop references --config=pmi_in_simple.js
 */

// Underscore is required to work with objects.
global._ = require('underscore');

var pmiBackstopHelper = require('../../_pmi_backstopjs_helper.js');
var pmiDomains = require('../../_pmi_domains.js');

var scenarios = [];

var refURL = pmiDomains.getURL('us', 'prod');
var testURL = pmiDomains.getURL('us', 'prod');

var languagePrefix = '/en-us/';

var i = 0;

// Pages to review as anonymous user.
var sitemap = [
  'search/patient/lyrica',
  'search/patient/lyrica dose modification',
  'search/patient/sutent cancer',
  'search/patient/Ibrance',
  'search/patient/Ibrance Alopecia',
  'search/patient/Ibrance dosing',
  'search/patient/Ibrnc',
  'search/patient/Ibrans',
  'search/patient/Ibrans dose',
  'search/patient/Depo',
  'search/patient/Cleocin',
  'search/patient/Prevnar',
  'search/patient/Prevnar stability',
  'search/patient/dosing regimen',
  'search/patient/Ibrance cardiomyopathy',
  'search/patient/lyrica label',
  'search/patient/lyrica pain',
  'search/patient/lyrica pain diabet',
  'search/patient/Ibrance financial assistance',
  'search/patient/RELPAX microbiological specification',
  'search/patient/lyrica dosing twice daily',
  'search/patient/Ibrance What should I tell my healthcare provider',
  'search/patient/Ibrance Website for Healthcare Professionals',
  'search/patient/depo Website for Healthcare Professionals',
  'search/patient/flagyl dosage and administration',
  'search/patient/zyvox intravenous label',
];

var scenarios = [];

for (var j = 0; j < sitemap.length; j++) {
  var path = sitemap[j];
  var pathLabel = path.replace('search/patient/', '');

  var page = {
    label: pathLabel,
    path: languagePrefix + path,
  };
  scenarios.push(
    pmiBackstopHelper.createScenario(page, '', '', refURL, testURL)
  );
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/us_patient_search', scenarios);

module.exports = config;
