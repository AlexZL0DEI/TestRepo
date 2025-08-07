/**
 * Backstop scenarios for PMI All European markets and for GDPR Cookie concept only 
 */


// Underscore is required to work with objects.
global._ = require('underscore');

var pmiBackstopHelper = require('../../_pmi_backstopjs_helper.js');
var pmiDomains = require('../../_pmi_domains.js');

var scenarios = [];

var i = 0;


// Full list.
var sitemap = [
  {
    pathes: [
	
	
'fr[split]/fr-fr/pfizer-biontech-covid-19-vaccine',
'fr[split]/en-fr/pfizer-biontech-covid-19-vaccine',
'ca[split]/en-ca/pfizer-biontech-covid-19-vaccine', 
'ca[split]/fr-ca/pfizer-biontech-covid-19-vaccine',
'us[split]/es-us/patient/covid-19-mrna-vaccine-bnt162',	
'us[split]/en-us/pfizer-biontech-covid-19-vaccine',	
'uk[split]/en-gb/covid-19-mrna-vaccine-bnt162',
'uk[split]/gb-nir/covid-19-mrna-vaccine-bnt162',
'us[split]/es-us/patient/covid-19-mrna-vaccine-bnt162',
'no[split]/en-no/pfizer-biontech-covid-19-vaccine',
'no[split]/en-no/patient/covid-19-mrna-vaccine-bnt16',	
'nz[split]/en-nz/pfizer-biontech-covid-19-vaccine',
'nz[split]/en-nz/patient/pfizer-biontech-covid-19-vaccine',	
'za[split]/en-za/covid-19-mrna-vaccine-bnt162',
'au[split]/en-au/patient/pfizer-biontech-covid-19-vaccine',	
'au[split]/en-au/pfizer-biontech-covid-19-vaccine',	
'gulf[split]/en-gulf/covid-19-mrna-vaccine-bnt162',
'sa[split]/en-sa/covid-19-mrna-vaccine-bnt162',
'br[split]/pt-br/pfizer-biontech-covid-19-vaccine',
'kr[split]/ko-kr/pfizer-biontech-covid-19-vaccine',
'se[split]en-se/pfizer-biontech-covid-19-vaccine',
          ],
  }
];

// Init pages array.
var pages = [];
var url;
var path;
var start = 0;
var end = 999;
var current = -1;

for (var k = 0; k < sitemap.length; k++) {
  for (var p = 0; p < sitemap[k].pathes.length; p++) {
    current++;
    current++;
    if (current < start) {
      continue;
    }

    if (start >= end) {
      break;
    }

    url = sitemap[k].pathes[p].split("[split]");

    var refURL = pmiDomains.getURL(url[0], 'dev4');
    var testURL = pmiDomains.getURL(url[0], 'prod');

    var path = url[1];
    var pathLabel = url[0] + '_' + path.replace('/', '');

    pages.push({
      // label: start + '_' + pathLabel,
      label: pathLabel,
      path: path,
      removeSelectors: ["#_evidon_banner", "#_evh-button",],
      referenceDomain: refURL,
      testDomain: testURL,
    });
    start++;
  }
}



// Scenarios for anonymous users.
var i = 0;
for (var j = 0; j < pages.length; j++) {
  scenarios[i++] = pmiBackstopHelper.createScenario(pages[j], '', '', pages[j].referenceDomain, pages[j].testDomain);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/Covid', scenarios);

module.exports = config;
