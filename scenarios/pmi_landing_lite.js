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
      'us[split]/en-us?1',
      'au[split]/en-au?1',
      'za[split]/en-za?1',
      'ar[split]/es-ar?1',
      'uk[split]/en-gb?1',
    ],
  }
];
// Test in case something is broken.
var sitemap2 = [
  {
    pathes: [
      'sa[split]/en-sa?1',
    ],
  }
];
// Full list.
var sitemap1 = [
  {
    pathes: [
      'ar[split]/es-ar?1',
      'at[split]/de-at?1',
      'au[split]/en-au?1',
      'be[split]/fr-be?1',
      'be[split]/nl-be?1',
      'br[split]/pt-br?1',
      'ca[split]/en-ca?1',
      'ca[split]/fr-ca?1',
      'ch[split]/de-ch?1',
      'ch[split]/fr-ch?1',
      'cl[split]/es-cl?1',
      'co[split]/es-co?1',
      'cr[split]/es-cac?1',
      'de[split]/de-de?1',
      'dk[split]/en-dk?1',
      'do[split]/es-cac?1',
      'dz[split]/fr-dz?1',
      'dz[split]/en-dz?1',
      'ec[split]/es-ec?1',
      'es[split]/es-es?1',
      'fi[split]/en-fi?1',
      'gr[split]/el-gr?1',
      'gt[split]/es-cac?1',
      'gulf[split]/en-gulf?1',
      'hk[split]/en-hk?1',
      'hn[split]/es-cac?1',
      'id[split]/en-id?1',
      'ie[split]/en-ie?1',
      'in[split]/en-in?1',
      'it[split]/it-it?1',
      'kr[split]/ko-kr?1',
      'mx[split]/es-mx?1',
      'ng[split]/en-near?1',
      'ni[split]/es-cac?1',
      'nl[split]/nl-nl?1',
      'no[split]/en-no?1',
      'nz[split]/en-nz?1',
      'pa[split]/es-cac?1',
      'pe[split]/es-pe?1',
      'ph[split]/en-ph?1',
      'pt[split]/pt-pt?1',
      'py[split]/es-py?1',
      'ru[split]/ru-ru?1',
      'sa[split]/en-sa?1',
      'se[split]/en-se?1',
      'sv[split]/es-cac?1',
      'tn[split]/en-tn?1',
      'tn[split]/fr-tn?1',
      'uk[split]/en-gb?1',
      'us[split]/en-us?1',
      'uy[split]/es-uy?1',
      've[split]/es-ve?1',
      'za[split]/en-za?1',
      'fr[split]/en-fr?1',
      'fr[split]/fr-fr?1',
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
    ],
  }
];

var sitemap = sitemap1;

// Init pages array.
var pages = [];
var url;
var path;
var i = 1;

for (var k = 0; k < sitemap.length; k++) {
  for (var p = 0; p < sitemap[k].pathes.length; p++) {
    url = sitemap[k].pathes[p].split("[split]");

    var refURL = pmiDomains.getURL(url[0], 'prod');
    var testURL = pmiDomains.getURL(url[0], 'prod');

    var path = url[1];
    var pathLabel = url[0] + '_' + path.replace('/', '').replace('?1', '');

    pages.push({
      // label: i + '_' + pathLabel,
      label: pathLabel,
      path: path,
      removeSelectors: ["#_evidon_banner", "#_evh-button",],
      referenceDomain: refURL,
      testDomain: testURL,
    });
    i++;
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

var config = pmiBackstopHelper.createBackstopJsConfig('data/landing_lite', scenarios);

module.exports = config;
