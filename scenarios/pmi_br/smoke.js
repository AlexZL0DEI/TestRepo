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

var refURL = pmiDomains.getURL('br', 'dev4');
var testURL = pmiDomains.getURL('br', 'dev5');
 var folderName = 'smoke';
// var folderName = 'smoke_hcp';
//var folderName = 'smoke_patient';
// var folderName = 'smoke_grv';

var languagePrefix = '/pt-br/';
var sitemap = [
  'home',
  'quem-somos',
  'nossos-produtos',
  'recursos',
  'congress-materials',
  'congress-materials/ta/rare-disease',
  'congress-materials/ta/rare-disease/hemophilia',
  'fale-conosco',
  'solicitacao-de-informacao',
  'mapadosite',
  'termos-de-uso',
  'patient',
  'patient/quem-somos',
  'patient/nossos-produtos',
  'patient/termos-de-uso',
  'search/hcp',
  'search/hcp/PREVENAR 13 stability',
  'search/hcp/IBRANCE chronic',
  'search/hcp/IBRANCE availability',
  'search/hcp/TREVILOR RETARD elderly',
  'search/hcp/PREVENAR 13',
  'search/patient',
];

var i = 0;
var path = '';
for (var j = 0; j < sitemap.length; j++) {
  path = languagePrefix + sitemap[j];
  scenarios[i++] = pmiBackstopHelper.createSimpleScenario(path, refURL, testURL);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/br_' + folderName, scenarios);

module.exports = config;
