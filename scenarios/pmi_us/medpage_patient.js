/**
 * Backstop scenarios for Algeria (simple sitemap).
 */

// Underscore is required to work with objects.
var _ = require('underscore');

var pmiBackstopHelper = require('../../_pmi_backstopjs_helper.js');
var pmiDomains = require('../../_pmi_domains.js');

var scenarios = [];

var i = 0;

var refURL = pmiDomains.getURL('us', 'prod');
var testURL = pmiDomains.getURL('us', 'prod');

// List of pages, simple.
var sitemap = [
  {
    pathes: [
      'us[split]/en-us/patient/diflucan',
      'us[split]/en-us/patient/neurontin',
      'us[split]/en-us/patient/nicotrol-inhaler',
      'us[split]/en-us/patient/zithromax',
      'us[split]/en-us/patient/depo-provera',
      'us[split]/en-us/patient/provera',
      'us[split]/en-us/patient/effexor-xr',
      'us[split]/en-us/patient/zoloft',
      'us[split]/en-us/patient/protonix',
      'us[split]/en-us/patient/genotropin',
      'us[split]/en-us/patient/retacrit',
      'us[split]/en-us/patient/lyrica',
      'us[split]/en-us/patient/norvasc',
      'us[split]/en-us/patient/viagra',
      'us[split]/en-us/patient/premarin-vaginal-cream',
      'us[split]/en-us/patient/caverject-impulse-alprostadil',
      'us[split]/en-us/patient/pristiq',
      'us[split]/en-us/patient/xanax',
      'us[split]/en-us/patient/lipitor',
      'us[split]/en-us/patient/premarin',
      'us[split]/en-us/patient/cytotec',
      'us[split]/en-us/patient/tikosyn',
      'us[split]/en-us/patient/celebrex',
      'us[split]/en-us/patient/estring',
      'us[split]/en-us/patient/xeljanz',
      'us[split]/en-us/patient/cleocin-vaginal-ovules',
      'us[split]/en-us/patient/depo-subq-provera-104',
      'us[split]/en-us/patient/depo-estradiol',
      'us[split]/en-us/patient/nitrostat',
      'us[split]/en-us/patient/chantix',
      'us[split]/en-us/patient/nicotrol-ns',
      'us[split]/en-us/patient/prempro-and-premphase',
      'us[split]/en-us/patient/geodon',
      'us[split]/en-us/patient/embeda-extended-release-cii',
      'us[split]/en-us/patient/vyndaqel-or-vyndamax',
      'us[split]/en-us/patient/aromasin',
      'us[split]/en-us/patient/eucrisa',
      'us[split]/en-us/patient/ibrance',
      'us[split]/en-us/patient/inflectra',
      'us[split]/en-us/patient/xanax-xr',
      'us[split]/en-us/patient/arthrotec',
      'us[split]/en-us/patient/dilantin-extended-oral-capsules',
      'us[split]/en-us/patient/lyrica-cr',
      'us[split]/en-us/patient/relpax',
      'us[split]/en-us/patient/cardura',
      'us[split]/en-us/patient/vfend',
      'us[split]/en-us/patient/glucotrol-xl',
      'us[split]/en-us/patient/halcion',
      'us[split]/en-us/patient/dilantin',
      'us[split]/en-us/patient/detrol-la',
      'us[split]/en-us/patient/lorbrena',
      'us[split]/en-us/patient/caduet',
      'us[split]/en-us/patient/feldene',
      'us[split]/en-us/patient/revatio',
      'us[split]/en-us/patient/dilantin-infatabs',
      'us[split]/en-us/patient/cleocin-vaginal-cream',
      'us[split]/en-us/patient/benefix',
      'us[split]/en-us/patient/talzenna',
      'us[split]/en-us/patient/cardura-xl',
      'us[split]/en-us/patient/bosulif',
      'us[split]/en-us/patient/rapamune',
      'us[split]/en-us/patient/nivestym',
      'us[split]/en-us/patient/zarontin-capsules',
      'us[split]/en-us/patient/xalkori',
      'us[split]/en-us/patient/toviaz',
      'us[split]/en-us/patient/inlyta',
      'us[split]/en-us/patient/duavee',
      'us[split]/en-us/patient/somavert',
      'us[split]/en-us/patient/sutent',
      'us[split]/en-us/patient/detrol',
      'us[split]/en-us/patient/premarin-intravenous',
      'us[split]/en-us/patient/zithromax#what-is-zithromax',
      'us[split]/en-us/patient/menest',
      'us[split]/en-us/patient/diflucan#what-is-a-vaginal-yeast-infection',
      'us[split]/en-us/patient/diflucan#what-is-diflucan',
      'us[split]/en-us/patient/zarontin-oral-solution',
      'us[split]/en-us/patient/provera',
      'us[split]/en-us/patient/caverject-impulse-alprostadil#ifu',
      'us[split]/en-us/patient/celontin',
      'us[split]/en-us/patient/depo-subq-provera-104#instructions-for-use',
      'us[split]/en-us/patient/zithromax',
      'us[split]/en-us/patient/provera',
      'us[split]/en-us/patient/zoloft#what-are-the-ingredients-in-zoloft',
      'us[split]/en-us/patient/effexor-xr#what-are-the-possible-side-effects',
      'us[split]/en-us/patient/provera#what-is-provera-used-for',
      'us[split]/en-us/patient/diflucan#who-should-not-take-diflucan',
      'us[split]/en-us/patient/provera',
      'us[split]/en-us/patient/premarin-vaginal-cream',
      'us[split]/en-us/patient/xyntha-lyophilized-powder',
      'us[split]/en-us/patient/diflucan',
      'us[split]/en-us/patient/retacrit',
      'us[split]/en-us/patient/provera#who-should-not-take-provera',
      'us[split]/en-us/patient/premarin-vaginal-cream',
      'us[split]/en-us/patient/diflucan#cp_di',
      'us[split]/en-us/patient/premarin-vaginal-cream',
      'us[split]/en-us/patient/viagra#what-are-the-ingredients-in-viagra',
      'us[split]/en-us/patient/retacrit#what-is-retacrit',
      'us[split]/en-us/patient/neurontin#how-should-i-take-neurontin',
      'us[split]/en-us/patient/depo-provera',
    ],
  }
];

// Init pages array.
var pages = [];
var url;
var path;

for (var k = 0; k < sitemap.length; k++) {
  for (var p = 0; p < sitemap[k].pathes.length; p++) {
    url = sitemap[k].pathes[p].split("[split]");

    var path = url[1];

    pages.push({
      label: url[0] + path,
      // Anchor will open all sections.
      path: path + '#pmi-control-all-accordion-show',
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
  scenarios[i++] = pmiBackstopHelper.createScenario(pages[j], '', '', pages[j].referenceDomain, pages[j].testDomain);
}

var config = pmiBackstopHelper.createBackstopJsConfig('data/us_medpage_patient', scenarios);

module.exports = config;
