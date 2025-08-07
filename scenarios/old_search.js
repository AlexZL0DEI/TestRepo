/**
 * Backstop scenarios for PMI landing page (in progress)
 */

// Underscore is required to work with objects.
var _ = require('underscore');

var pmiBackstopHelper = require('../../_pmi_backstopjs_helper.js');
var pmiDomains = require('../../_pmi_domains.js');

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
      'br[split]/pt-br',
    ],
  }
];
// Full list.
var sitemap1 = [
  {
    pathes: [
      'ar[split]/es-ar',
      'at[split]/de-at',
      // 'au[split]/en-au',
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
      // 'dk[split]/en-dk',
      'do[split]/es-cac',
      'ec[split]/es-ec',
      'es[split]/es-es',
      'fi[split]/en-fi',
      'gr[split]/el-gr',
      'gt[split]/es-cac',
      'gulf[split]/en-gulf',
      'hk[split]/en-hk',
      'hn[split]/es-cac',
      'id[split]/en-id',
      // 'ie[split]/en-ie',
      'in[split]/en-in',
      'it[split]/it-it',
      'kr[split]/ko-kr',
      'mx[split]/es-mx',
      'ng[split]/en-near',
      'ni[split]/es-cac',
      'nl[split]/nl-nl',
      'no[split]/en-no',
      // 'nz[split]/en-nz',
      'pa[split]/es-cac',
      'pe[split]/es-pe',
      'ph[split]/en-ph',
      // 'pt[split]/pt-pt',
      'py[split]/es-py',
      'ru[split]/ru-ru',
      'sa[split]/en-sa',
      'se[split]/en-se',
      'sv[split]/es-cac',
      'tn[split]/en-tn',
      'tn[split]/fr-tn',
      'uk[split]/en-gb',
      // 'us[split]/en-us',
      'uy[split]/es-uy',
      've[split]/es-ve',
      'za[split]/en-za',
      'fr[split]/en-fr',
      'fr[split]/fr-fr',
    ],
  }
];

var sitemap = sitemap1;

// Init pages array.
var pages = [];
var url;
var path;

for (var k = 0; k < sitemap.length; k++) {
  for (var p = 0; p < sitemap[k].pathes.length; p++) {
    url = sitemap[k].pathes[p].split("[split]");

    var refURL = pmiDomains.getURL(url[0], 'prod');
    var testURL = pmiDomains.getURL(url[0], 'prod');

    var path = url[1];

    pages.push({
      label: url[0] + path + " landing",
      path: path,
      removeSelectors: ["#_evidon_banner", "#_evh-button",],
      referenceDomain: refURL,
      testDomain: testURL,
    });
  }
}

// Start generating scenarios for backstop.
// Possible the same (shared) code for all markets.
var scenarios = [];

// Scenarios for anonymous users.
for (var j = 0; j < pages.length; j++) {
  scenarios[i++] = pmiBackstopHelper.createScenario(pages[j], i, '', pages[j].referenceDomain, pages[j].testDomain);
  scenarios[i++] = pmiBackstopHelper.createLoginScenario(i, pages[j].referenceDomain, pages[j].testDomain);
  scenarios[i++] = pmiBackstopHelper.createSearchScenario(i, pages[j].referenceDomain, pages[j].testDomain, 'Palbociclib', 'Dose modification');
  // scenarios[i++] = pmiBackstopHelper.createSearchScenario(i, pages[j].referenceDomain, pages[j].testDomain, 'palbociclib', 'stability');
  scenarios[i++] = pmiBackstopHelper.createSearchScenario(i, pages[j].referenceDomain, pages[j].testDomain, 'Palbociclib', 'dsfjsdifjsdf');
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/old_search', scenarios);

module.exports = config;
