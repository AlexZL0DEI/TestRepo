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
      'us[split]/en-us/neurontin/dosage-admin',
      'us[split]/en-us/zithromax/dosage-admin',
      'us[split]/en-us/diflucan/dosage-admin',
      'us[split]/en-us/zosyn/dosage-admin',
      'us[split]/en-us/diflucan/warnings',
      'us[split]/en-us/depo-provera/dosage-admin',
      'us[split]/en-us/solu-medrol/dosage-admin',
      'us[split]/en-us/zoloft/overdose',
      'us[split]/en-us/flagyl/dosage-admin',
      'us[split]/en-us/protonix/dosage-admin',
      'us[split]/en-us/genotropin/instructions',
      'us[split]/en-us/effexor-xr/dosage-admin',
      'us[split]/en-us/zoloft/dosage-forms',
      'us[split]/en-us/neurontin/dosage-forms',
      'us[split]/en-us/bicillin-la/dosage-admin',
      'us[split]/en-us/effexor-xr/overdose',
      'us[split]/en-us/depo-provera/drug-interactions',
      'us[split]/en-us/zithromax-iv/dosage-admin',
      'us[split]/en-us/vistaril/dosage-admin',
      'us[split]/en-us/norvasc/fda-label',
      'us[split]/en-us/prevnar-13/dosage-admin',
      'us[split]/en-us/tikosyn/warnings',
      'us[split]/en-us/depo-testosterone/description',
      'us[split]/en-us/cleocin-pediatric/dosage-admin',
      'us[split]/en-us/effexor-xr/dosage-forms',
      'us[split]/en-us/flagyl/warnings',
      'us[split]/en-us/lyrica/dosage-forms',
      'us[split]/en-us/tygacil/dosage-admin',
      'us[split]/en-us/provera/dosage-admin',
      'us[split]/en-us/depo-medrol-single-dose-vial/dosage-admin',
      'us[split]/en-us/neurontin/medguide',
      'us[split]/en-us/genotropin/dosage-admin',
      'us[split]/en-us/neurontin/overdose',
      'us[split]/en-us/lyrica/overdose',
      'us[split]/en-us/caverject-impulse-alprostadil/instructions',
      'us[split]/en-us/zithromax/description',
      'us[split]/en-us/neurontin/clinical-pharmacology',
      'us[split]/en-us/lyrica/warnings',
      'us[split]/en-us/xalatan/storage-handling',
      'us[split]/en-us/depo-provera/contradictions',
      'us[split]/en-us/vistaril/overdose',
      'us[split]/en-us/cytomel/dosage-admin',
      'us[split]/en-us/silvadene-cream/dosage-admin',
      'us[split]/en-us/aldactone/dosage-admin',
      'us[split]/en-us/depo-testosterone/dosage-admin',
      'us[split]/en-us/glucotrol/dosage-admin',
      'us[split]/en-us/protonix-iv/dosage-admin',
      'us[split]/en-us/lyrica/dosage-admin',
      'us[split]/en-us/zyvox/dosage-admin',
      'us[split]/en-us/estring/instructions',
      'us[split]/en-us/depo-testosterone/storage-handling',
      'us[split]/en-us/prempro-and-premphase/fda-label',
      'us[split]/en-us/lincocin/dosage-admin',
      'us[split]/en-us/effexor-xr/drug-interactions',
      'us[split]/en-us/flagyl/overdose',
      'us[split]/en-us/nitrostat/storage-handling',
      'us[split]/en-us/protonix/instructions',
      'us[split]/en-us/neurontin/warnings',
      'us[split]/en-us/viagra/clinical-pharmacology',
      'us[split]/en-us/pristiq/medguide',
      'us[split]/en-us/vfend/dosage-admin',
      'us[split]/en-us/depo-provera/storage-handling',
      'us[split]/en-us/retacrit/dosage-admin',
      'us[split]/en-us/penicillin-g-procaine/dosage-admin',
      'us[split]/en-us/neurontin/drug-interactions',
      'us[split]/en-us/geodon/dosage-admin',
      'us[split]/en-us/inflectra/dosage-admin',
      'us[split]/en-us/premarin/dosage-admin',
      'us[split]/en-us/viagra/warnings',
      'us[split]/en-us/neurontin/storage-handling',
      'us[split]/en-us/aldactone/clinical-pharmacology',
      'us[split]/en-us/cyklokapron/contradictions',
      'us[split]/en-us/zoloft/drug-interactions',
      'us[split]/en-us/zoloft/dosage-admin',
      'us[split]/en-us/prevnar-13/storage-handling',
      'us[split]/en-us/xeljanz/dosage-admin',
      'us[split]/en-us/lipitor/dosage-admin',
      'us[split]/en-us/solu-medrol/description',
      'us[split]/en-us/genotropin/storage-handling',
      'us[split]/en-us/zoloft/clinical-pharmacology',
      'us[split]/en-us/xanax/clinical-pharmacology',
      'us[split]/en-us/depo-provera/fda-label',
      'us[split]/en-us/celebrex/contradictions',
      'us[split]/en-us/lyrica/clinical-pharmacology',
      'us[split]/en-us/viagra/drug-interactions',
      'us[split]/en-us/lyrica/indications-usage',
      'us[split]/en-us/lyrica/drug-interactions',
      'us[split]/en-us/zoloft/warnings',
      'us[split]/en-us/tikosyn/dosage-admin',
      'us[split]/en-us/premarin/dosage-forms',
      'us[split]/en-us/flagyl/contradictions',
      'us[split]/en-us/cytotec/warnings',
      'us[split]/en-us/protonix/drug-interactions',
      'us[split]/en-us/cleocin-phosphate-injection/dosage-admin',
      'us[split]/en-us/zithromax/clinical-pharmacology',
      'us[split]/en-us/protonix/overdose',
      'us[split]/en-us/zoloft/medguide',
      'us[split]/en-us/lyrica-cr/dosage-admin',
      'us[split]/en-us/prempro-and-premphase/dosage-forms',
      'us[split]/en-us/cerebyx/dosage-admin',
      'us[split]/en-us/nitrostat/dosage-admin',
      'us[split]/en-us/xanax/dosage-admin',
      'us[split]/en-us/xanax/warnings',
      'us[split]/en-us/cyklokapron/dosage-admin',
      'us[split]/en-us/norvasc/dosage-admin',
      'us[split]/en-us/celebrex/clinical-pharmacology',
      'us[split]/en-us/flagyl/clinical-pharmacology',
      'us[split]/en-us/relpax/dosage-admin',
      'us[split]/en-us/besponsa/dosage-admin',
      'us[split]/en-us/protonix/warnings',
      'us[split]/en-us/aldactone/population-use',
      'us[split]/en-us/levoxyl/drug-interactions',
      'us[split]/en-us/viagra/contradictions',
      'us[split]/en-us/aromasin/dosage-admin',
      'us[split]/en-us/zinecard/dosage-admin',
      'us[split]/en-us/effexor-xr/warnings',
      'us[split]/en-us/lipitor/drug-interactions',
      'us[split]/en-us/dilantin-125/drug-interactions',
      'us[split]/en-us/effexor-xr/clinical-pharmacology',
      'us[split]/en-us/eraxis/dosage-admin',
      'us[split]/en-us/zithromax/indications-usage',
      'us[split]/en-us/xalatan/dosage-admin',
      'us[split]/en-us/celebrex/dosage-admin',
      'us[split]/en-us/cortisporin-otic-solution/warnings',
      'us[split]/en-us/xeljanz/clinical-pharmacology',
      'us[split]/en-us/geodon/warnings',
      'us[split]/en-us/xeljanz/medguide',
      'us[split]/en-us/celebrex/population-use',
      'us[split]/en-us/retacrit/instructions',
      'us[split]/en-us/celebrex/drug-interactions',
      'us[split]/en-us/zoloft/patient-counseling',
      'us[split]/en-us/zithromax/dosage-forms',
      'us[split]/en-us/levoxyl/clinical-pharmacology',
      'us[split]/en-us/cytotec/overdose',
      'us[split]/en-us/tapazole/warnings',
      'us[split]/en-us/protonix/medguide',
      'us[split]/en-us/medrol/warnings',
      'us[split]/en-us/silvadene-cream/indications-usage',
      'us[split]/en-us/corvert/dosage-admin',
      'us[split]/en-us/solu-cortef-without-preservative/dosage-admin',
      'us[split]/en-us/nitrostat/dosage-forms',
      'us[split]/en-us/solu-cortef-without-preservative/description',
      'us[split]/en-us/zyvox/highlights',
      'us[split]/en-us/nitrostat/patient-counseling',
      'us[split]/en-us/zithromax/storage-handling',
      'us[split]/en-us/neurontin/indications-usage',
      'us[split]/en-us/minipress/warnings',
      'us[split]/en-us/ibrance/dosage-admin',
      'us[split]/en-us/chantix/patient-counseling',
      'us[split]/en-us/zoloft/indications-usage',
      'us[split]/en-us/norvasc/indications-usage',
      'us[split]/en-us/bicillin-la-pediatric/dosage-admin',
      'us[split]/en-us/depo-provera/warnings',
      'us[split]/en-us/bicillin-la/storage-handling',
      'us[split]/en-us/retacrit/medguide',
      'us[split]/en-us/silvadene-cream/warnings',
      'us[split]/en-us/unasyn/dosage-admin',
      'us[split]/en-us/lipitor/clinical-pharmacology',
      'us[split]/en-us/tapazole/dosage-admin',
      'us[split]/en-us/norvasc/clinical-pharmacology',
      'us[split]/en-us/diflucan/clinical-pharmacology',
      'us[split]/en-us/pristiq/population-use',
      'us[split]/en-us/pristiq/warnings',
      'us[split]/en-us/altace-capsules/dosage-admin',
      'us[split]/en-us/minipress/overdose',
      'us[split]/en-us/zosyn/clinical-pharmacology',
      'us[split]/en-us/zoloft/contradictions',
      'us[split]/en-us/aromasin/clinical-pharmacology',
      'us[split]/en-us/flagyl/indications-usage',
      'us[split]/en-us/lyrica/contradictions',
      'us[split]/en-us/trumenba/dosage-admin',
      'us[split]/en-us/unasyn/other',
      'us[split]/en-us/azulfidine/warnings',
      'us[split]/en-us/bicillin-la/warnings',
      'us[split]/en-us/lipitor/overdose',
      'us[split]/en-us/effexor-xr/medguide',
      'us[split]/en-us/geodon/overdose',
      'us[split]/en-us/zithromax/patient-counseling',
      'us[split]/en-us/rapamune/dosage-admin',
      'us[split]/en-us/zoloft/clinical-studies',
      'us[split]/en-us/zoloft/drug-abuse',
      'us[split]/en-us/xeljanz/warnings',
      'us[split]/en-us/celebrex/warnings',
      'us[split]/en-us/halcion/dosage-admin',
      'us[split]/en-us/zosyn/drug-interactions',
      'us[split]/en-us/diflucan/contradictions',
      'us[split]/en-us/pristiq/drug-interactions',
      'us[split]/en-us/xanax/medguide',
      'us[split]/en-us/pristiq/dosage-forms',
      'us[split]/en-us/silvadene-cream/storage-handling',
      'us[split]/en-us/lipitor/clinical-studies',
      'us[split]/en-us/lipitor/fda-label',
      'us[split]/en-us/medrol/dosage-admin',
      'us[split]/en-us/premarin-intravenous/dosage-admin',
      'us[split]/en-us/zithromax/drug-interactions',
      'us[split]/en-us/lipitor/warnings',
      'us[split]/en-us/benefix/dosage-admin',
      'us[split]/en-us/depo-medrol-single-dose-vial/description',
      'us[split]/en-us/geodon/fda-label',
      'us[split]/en-us/norvasc/adverse-reactions',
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

var config = pmiBackstopHelper.createBackstopJsConfig('data/us_medpage_hcp_section', scenarios);

module.exports = config;
