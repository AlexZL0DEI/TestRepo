/**
 * Backstop scenarios for PMI landing page (in progress)
 */

// Underscore is required to work with objects.
var _ = require('underscore');

var pmiBackstopHelper = require('../_pmi_backstopjs_helper.js');
var pmiDomains = require('../_pmi_domains.js');

var scenarios = [];

var i = 0;

// Top visited pages + critical pass.
var sitemap0 = [
  {
    pathes: [
      'us[split]/en-us',
      'au[split]/en-au',
      'za[split]/en-za',
      'ar[split]/es-ar',
      'uk[split]/en-gb',
    ],
  }
];
// Test in case something is broken.
var sitemap2 = [
  {
    pathes: [
      'sa[split]/en-sa',
    ],
  }
];
// Full list.
var sitemap1 = [
  {
    pathes: [
      'ar[split]/es-ar',
      'at[split]/de-at',
      'au[split]/en-au',
      'be[split]/fr-be',
      'be[split]/nl-be',
      'br[split]/pt-br',
      'ca[split]/en-ca',
      'ca[split]/fr-ca',
      'ch[split]/de-ch',
      'ch[split]/fr-ch',
      'cl[split]/es-cl',
      'co[split]/es-co',
      'cr[split]/es-cac',
      'de[split]/de-de',
      'dk[split]/en-dk',
      'do[split]/es-cac',
      'dz[split]/fr-dz',
      'dz[split]/en-dz',
      'ec[split]/es-ec',
      'es[split]/es-es',
      'fi[split]/en-fi',
      'gr[split]/el-gr',
      'gt[split]/es-cac',
      'gulf[split]/en-gulf',
      'hk[split]/en-hk',
      'hn[split]/es-cac',
      'id[split]/en-id',
      'ie[split]/en-ie',
      'in[split]/en-in',
      'it[split]/it-it',
      'kr[split]/ko-kr',
      'mx[split]/es-mx',
      'ng[split]/en-near',
      'ni[split]/es-cac',
      'nl[split]/nl-nl',
      'no[split]/en-no',
      'nz[split]/en-nz',
      'pa[split]/es-cac',
      'pe[split]/es-pe',
      'ph[split]/en-ph',
      'pt[split]/pt-pt',
      'py[split]/es-py',
      'ru[split]/ru-ru',
      'sa[split]/en-sa',
      'se[split]/en-se',
      'sv[split]/es-cac',
      'tn[split]/en-tn',
      'tn[split]/fr-tn',
      'uk[split]/en-gb',
	   'uk[split]/gb-nir',
      'us[split]/en-us',
      'uy[split]/es-uy',
      've[split]/es-ve',
      'za[split]/en-za',
      'fr[split]/en-fr',
      'fr[split]/fr-fr',
      'covid[split]/en-sg/covid-19-mrna-vaccine-bnt162',
      'covid[split]/en-afme/covid-19-mrna-vaccine-bnt162',
      'us[split]/en-us/pfizer-biontech-covid-19-vaccine',
      'us[split]/en-us/patient/pfizer-biontech-covid-19-vaccine',
      'tn[split]/en-tn/covid-19-mrna-vaccine-bnt162',
      'tn[split]/fr-tn/covid-19-mrna-vaccine-bnt162',
      'ca[split]/en-ca/pfizer-biontech-covid-19-vaccine',
      'ca[split]/fr-ca/pfizer-biontech-covid-19-vaccine',
      'uk[split]/en-gb/covid-19-mrna-vaccine-bnt162',
      'fr[split]/fr-fr/pfizer-biontech-covid-19-vaccine',
      'fr[split]/en-fr/pfizer-biontech-covid-19-vaccine',
      'sa[split]/en-sa/covid-19-mrna-vaccine-bnt162',
      'gulf[split]/en-gulf/covid-19-mrna-vaccine-bnt162',
      'au[split]/en-au/patient/pfizer-biontech-covid-19-vaccine',
      'au[split]/en-au/pfizer-biontech-covid-19-vaccine',
      'nz[split]/en-nz/patient/pfizer-biontech-covid-19-vaccine',
      'nz[split]/en-nz/pfizer-biontech-covid-19-vaccine',
      'za[split]/en-za/covid-19-mrna-vaccine-bnt162',
      'afme[split]/en-afme/covid19-mrna-vaccine-bnt162',
      'afme[split]/fr-afme/covid19-mrna-vaccine-bnt162',
	  'us[split]/es-us/patient/covid-19-mrna-vaccine-bnt162',
	  'us[split]/en-us/paxlovid',
	  'us[split]/en-us/patient/paxlovid',
	  'au[split]/en-au/paxlovid',
	  'au[split]en-au/patient/paxlovid',
	  'kr[split]/ko-kr/paxlovid-pagseurobideu',
    ],
  }
];

var sitemap = sitemap1;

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

    var refURL = pmiDomains.getURL(url[0], 'prod');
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
    pages.push({
      // label: start + '_' + pathLabel + "-auth",
      label: pathLabel + "-auth",
      path: path,
      onReadyScript: "hcpSelfAuth.js",
      removeSelectors: [],
      referenceDomain: refURL,
      testDomain: testURL,
    });
    start++;
  }
}

// Start generating scenarios for backstop.
// Possible the same (shared) code for all markets.
var scenarios = [];

// Scenarios for anonymous users.
var i = 0;
for (var j = 0; j < pages.length; j++) {
  scenarios[i++] = pmiBackstopHelper.createScenario(pages[j], '', '', pages[j].referenceDomain, pages[j].testDomain);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/landing', scenarios);

module.exports = config;
