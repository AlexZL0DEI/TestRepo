/**
 * Backstop scenarios for Algeria (simple sitemap).
 */

// Underscore is required to work with objects.
var _ = require('underscore');

var pmiBackstopHelper = require('../../_pmi_backstopjs_helper.js');
var pmiDomains = require('../../_pmi_domains.js');

var scenarios = [];

var i = 0;

// List of pages, simple.
var sitemap = [
  {
    pathes: [
      'us[split]/en-us/accupril',
      'us[split]/en-us/accuretic',
      'us[split]/en-us/aldactazide',
      'us[split]/en-us/aldactone',
      'us[split]/en-us/altace-capsules',
      'us[split]/en-us/aromasin',
      'us[split]/en-us/arthrotec',
      'us[split]/en-us/atgam',
      'us[split]/en-us/azulfidine',
      'us[split]/en-us/bacitracin',
      'us[split]/en-us/benefix',
      'us[split]/en-us/besponsa',
      'us[split]/en-us/bicillin-cr',
      'us[split]/en-us/bicillin-cr-900300',
      'us[split]/en-us/bicillin-la',
      'us[split]/en-us/bicillin-la-pediatric',
      'us[split]/en-us/bosulif',
      'us[split]/en-us/caduet',
      'us[split]/en-us/calan',
      'us[split]/en-us/calan-sr',
      'us[split]/en-us/camptosar',
      'us[split]/en-us/cardura',
      'us[split]/en-us/cardura-xl',
      'us[split]/en-us/caverject-impulse-alprostadil',
      'us[split]/en-us/celebrex',
      'us[split]/en-us/celontin',
      'us[split]/en-us/cerebyx',
      'us[split]/en-us/chantix',
      'us[split]/en-us/cleocin-hcl-capsules',
      'us[split]/en-us/cleocin-pediatric',
      'us[split]/en-us/cleocin-phosphate-injection',
      'us[split]/en-us/cleocin-t',
      'us[split]/en-us/cleocin-vaginal-cream',
      'us[split]/en-us/cleocin-vaginal-ovules',
      'us[split]/en-us/colestid-granules',
      'us[split]/en-us/colestid-tablets',
      'us[split]/en-us/cordarone',
      'us[split]/en-us/corgard',
      'us[split]/en-us/cortef',
      'us[split]/en-us/cortisporin-cream',
      'us[split]/en-us/cortisporin-ointment',
      'us[split]/en-us/cortisporin-otic-solution',
      'us[split]/en-us/corvert',
      'us[split]/en-us/corzide',
      'us[split]/en-us/cyklokapron',
      'us[split]/en-us/cytomel',
      'us[split]/en-us/cytotec',
      'us[split]/en-us/daurismo',
      'us[split]/en-us/daypro',
      'us[split]/en-us/depo-estradiol',
      'us[split]/en-us/depo-medrol-multi-dose-vial',
      'us[split]/en-us/depo-medrol-single-dose-vial',
      'us[split]/en-us/depo-provera',
      'us[split]/en-us/depo-provera-400',
      'us[split]/en-us/depo-subq-provera-104',
      'us[split]/en-us/depo-testosterone',
      'us[split]/en-us/detrol',
      'us[split]/en-us/detrol-la',
      'us[split]/en-us/diflucan',
      'us[split]/en-us/dilantin',
      'us[split]/en-us/dilantin-extended-oral-capsules',
      'us[split]/en-us/dilantin-infatabs',
      'us[split]/en-us/duavee',
      'us[split]/en-us/effexor-xr',
      'us[split]/en-us/elelyso',
      'us[split]/en-us/ellence',
      'us[split]/en-us/embeda-extended-release-cii',
      'us[split]/en-us/eraxis',
      'us[split]/en-us/estring',
      'us[split]/en-us/eucrisa',
      'us[split]/en-us/feldene',
      'us[split]/en-us/flagyl',
      'us[split]/en-us/flagyl-er-formulation',
      'us[split]/en-us/genotropin',
      'us[split]/en-us/geodon',
      'us[split]/en-us/glucotrol',
      'us[split]/en-us/glucotrol-xl',
      'us[split]/en-us/glynase-prestab',
      'us[split]/en-us/glyset',
      'us[split]/en-us/halcion',
      'us[split]/en-us/hemabate',
      'us[split]/en-us/ibrance',
      'us[split]/en-us/ibrance/dose-modification',
      'us[split]/en-us/idamycin',
      'us[split]/en-us/inflectra',
      'us[split]/en-us/inlyta',
      'us[split]/en-us/inspra',
      'us[split]/en-us/levoxyl',
      'us[split]/en-us/lincocin',
      'us[split]/en-us/lipitor',
      'us[split]/en-us/lopid',
      'us[split]/en-us/lorbrena',
      'us[split]/en-us/lyrica',
      'us[split]/en-us/lyrica-cr',
      'us[split]/en-us/lyrica-us-post-marketing-commitment-clinical-trials-and-additional-investigational-trials-recruiting-patients',
      'us[split]/en-us/medrol',
      'us[split]/en-us/menest',
      'us[split]/en-us/minipress',
      'us[split]/en-us/mycobutin',
      'us[split]/en-us/mylotarg',
      'us[split]/en-us/neosporin-gu-irrigant-sterile',
      'us[split]/en-us/neosporin-ophthalmic-solution-sterile',
      'us[split]/en-us/neurontin',
      'us[split]/en-us/nitrostat',
      'us[split]/en-us/nivestym',
      'us[split]/en-us/norvasc',
      'us[split]/en-us/penicillin-g-procaine',
      'us[split]/en-us/pfizerpen',
      'us[split]/en-us/premarin',
      'us[split]/en-us/premarin-intravenous',
      'us[split]/en-us/premarin-vaginal-cream',
      'us[split]/en-us/prempro-and-premphase',
      'us[split]/en-us/prepidil',
      'us[split]/en-us/prescribing-information',
      'us[split]/en-us/prevnar-13',
      'us[split]/en-us/pristiq',
      'us[split]/en-us/procardia',
      'us[split]/en-us/procardia-xl',
      'us[split]/en-us/prostin-e2',
      'us[split]/en-us/prostin-vr',
      'us[split]/en-us/protonix',
      'us[split]/en-us/protonix-iv',
      'us[split]/en-us/provera',
      'us[split]/en-us/r-gene-10',
      'us[split]/en-us/rapamune',
      'us[split]/en-us/relpax',
      'us[split]/en-us/resources',
      'us[split]/en-us/retacrit',
      'us[split]/en-us/revatio',
      'us[split]/en-us/silvadene-cream',
      'us[split]/en-us/skelaxin',
      'us[split]/en-us/solu-cortef-preservative',
      'us[split]/en-us/solu-cortef-without-preservative',
      'us[split]/en-us/solu-medrol',
      'us[split]/en-us/somavert',
      'us[split]/en-us/sutent',
      'us[split]/en-us/synarel',
      'us[split]/en-us/synercid',
      'us[split]/en-us/talzenna',
      'us[split]/en-us/tapazole',
      'us[split]/en-us/thrombin-jmi',
      'us[split]/en-us/tigan',
      'us[split]/en-us/tikosyn',
      'us[split]/en-us/torisel',
      'us[split]/en-us/toviaz',
      'us[split]/en-us/trecator',
      'us[split]/en-us/trumenba',
      'us[split]/en-us/tygacil',
      'us[split]/en-us/unasyn',
      'us[split]/en-us/vfend',
      'us[split]/en-us/viagra',
      'us[split]/en-us/vibramycin',
      'us[split]/en-us/viroptic',
      'us[split]/en-us/vistaril',
      'us[split]/en-us/vizimpro',
      'us[split]/en-us/vyndaqel-or-vyndamax',
      'us[split]/en-us/vyndaqel-or-vyndamax/dose-conversion',
      'us[split]/en-us/xalatan',
      'us[split]/en-us/xalkori',
      'us[split]/en-us/xanax',
      'us[split]/en-us/xanax-xr',
      'us[split]/en-us/xeljanz',
      'us[split]/en-us/xyntha-lyophilized-powder',
      'us[split]/en-us/xyntha-solofuse-lyophilized-powder-solution-prefilled-dual-chamber-syringe',
      'us[split]/en-us/zarontin-capsules',
      'us[split]/en-us/zarontin-oral-solution',
      'us[split]/en-us/zinecard',
      'us[split]/en-us/zirabev',
      'us[split]/en-us/zithromax',
      'us[split]/en-us/zithromax-600-mg-tablets',
      'us[split]/en-us/zithromax-iv',
      'us[split]/en-us/zoloft',
      'us[split]/en-us/zosyn',
      'us[split]/en-us/zyvox',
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

    var refURL = pmiDomains.getURL(url[0], 'prod');
    var testURL = pmiDomains.getURL(url[0], 'prod');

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

var config = pmiBackstopHelper.createBackstopJsConfig('data/us_medpage_hcp', scenarios);

module.exports = config;
