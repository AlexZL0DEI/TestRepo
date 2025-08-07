/**
 * Helper file: list of domains of all PMI sites (prod, dev2 etc).
 */

var filename = 'medinfo/_pmi_domains.js';
filename = '______________________' + filename;

// Underscore is required to work with objects.
var _ = require('underscore');

// Load basic auth creds.
var pmiAuth = require("./_pmi_auth.js");

 /**
 * List of production domains of all PMI sites.
 *
 * Updated 11/20/2018.
 */
var pmiProdDomains = {
  afme: "https://www.pfizermedicalinformationafrica.com",
  ar: "https://www.pfizermedinfo.com.ar",
  at: "https://www.pfizermedicalinformation.at",
  au: "https://www.pfizermedicalinformation.com.au",
  be: "https://www.pfizermedicalinformation.be",
  br: "https://www.pfizermedicalinformation.com.br",
  ca: "https://www.pfizermedicalinformation.ca",
  ch: "https://www.pfizermedicalinformation.ch",
  cl: "https://www.pfizermedicalinformation.cl",
  co: "https://www.pfizermedicalinformation.com.co",
  cr: "https://www.pfizermedicalinformation.co.cr",
  de: "https://www.pfizermedicalinformation.de",
  dk: "https://www.pfizermedicalinformation.dk",
  do: "https://www.pfizermedicalinformation.com.do",
  dz: "https://www.pfizermedicalinformation.com.dz",
  ec: "https://www.pfizermedicalinformation.ec",
  es: "https://www.pfizermedicalinformation.es",
  fi: "https://www.pfizermedicalinformation.fi",
  fr: "https://www.pfizermedicalinformation.fr",
  gr: "https://www.pfizermedicalinformation.gr",
  gt: "https://www.pfizermedicalinformation.com.gt",
  gulf: "https://www.pfizermedicalinformationgulf.com",
  hk: "https://www.pfizermedicalinformation.com.hk",
  hn: "https://www.pfizermedicalinformation.hn",
  id: "https://www.pfizermedicalinformation.co.id",
  ie: "https://www.pfizermedicalinformation.ie",
  in: "https://www.pfizermedicalinformation.in",
  it: "https://www.pfizermedicalinformation.it",
  kr: "https://www.pfizermedinfo.co.kr",
  mx: "https://www.pfizermedicalinformation.com.mx",
  ng: "https://www.pfizermedicalinformationng.com",
  ni: "https://www.pfizermedicalinformation.com.ni",
  nl: "https://www.pfizermedicalinformation.nl",
  no: "https://www.pfizermedicalinformation.no",
  nz: "https://www.pfizermedicalinformation.co.nz",
  pa: "https://www.pfizermedicalinformation.com.pa",
  pe: "https://www.pfizermedicalinformation.com.pe",
  ph: "https://www.pfizermedicalinformation.ph",
  pt: "https://www.pfizermedicalinformation.pt",
  py: "https://www.pfizermedicalinformation.com.py",
  ru: "https://www.pfizermedinfo.ru",
  sa: "https://www.pfizermedicalinformation.sa",
  se: "https://www.pfizermedicalinformation.se",
  sv: "https://www.pfizermedicalinformation.com.sv",
  tn: "https://www.pfizermedicalinformation.com.tn",
  uk: "https://www.pfizermedicalinformation.co.uk",
  us: "https://www.pfizermedicalinformation.com",
  uy: "https://www.pfizermedinfo.com.uy",
  ve: "https://www.pfizermedicalinformation.com.ve",
  za: "https://www.pfizermedicalinformation.co.za",
  covid: "https://www.pmi-covid.com",
  jp: "https://www.pfizermedicalinformation.jp"
};

var pmiDev2Pattern = "https://[pmi_market_iso2].dev2.pfizermedical.info";
var pmiAcquiaMainPattern = "https://pfmedinfouk-[acquia_env].pfizersite.io";
var pmiAcquiaAliasesPattern = "https://[pmi_market_iso2].[acquia_env].pfizermedical.info";
var pmiLocalDefault = "http://medinfo.docksal";
var pmiLocalPattern = "http://[pmi_market_iso2].medinfo.docksal";

getProdURL = function(pmiMarketIso2) {
  if (pmiProdDomains[pmiMarketIso2]) {
    return pmiProdDomains[pmiMarketIso2];
  }
  else {
    console.log(filename + " Error. Production URL not found for market with ISO2 code: " + pmiMarketIso2 + ".");
    console.log(filename + " Existing on error.");
    process.exit(1);
  }
}

getNonProdAcquiaURL = function(pmiMarketIso2, acquiaEnv) {
  // Default to dev2 - main UAT env.
  if ((typeof(acquiaEnv) == 'undefined') || (acquiaEnv == '')) {
    acquiaEnv = 'dev2';
  }
  // Fix stage URL, is named differently.
  if ((acquiaEnv == 'test') || (acquiaEnv == 'stage')) {
    acquiaEnv = 'stage';
  }
  // Is no market - use default Acquia URL.
  if ((typeof(pmiMarketIso2) == 'undefined') || (pmiMarketIso2 == '')) {
    return pmiAcquiaMainPattern.replace("[acquia_env]", acquiaEnv);
  }
  else {
    return pmiAcquiaAliasesPattern.replace("[pmi_market_iso2]", pmiMarketIso2).replace("[acquia_env]", acquiaEnv);
  }
}

getLocalURL = function(pmiMarketIso2) {
  if ((typeof(pmiMarketIso2) == 'undefined') || (pmiMarketIso2 == '')) {
    return pmiLocalDefault;
  } else {
    return pmiLocalPattern.replace("[pmi_market_iso2]", pmiMarketIso2);
  }
}

getNonProdURL = function(pmiMarketIso2, acquiaEnv) {
  if (acquiaEnv == 'local') {
    return getLocalURL(pmiMarketIso2);
  }
  else {
    return getNonProdAcquiaURL(pmiMarketIso2, acquiaEnv);
  }
}

getURL = function(pmiMarketIso2, acquiaEnv) {
  if (acquiaEnv == 'prod') {
    return getProdURL(pmiMarketIso2);
  }
  else {
    return getNonProdURL(pmiMarketIso2, acquiaEnv);
  }
}

// Optional: validate generated scenarios.
// console.log(pmiProdDomains);

// Example of use:
// @code
// var pmiDomains = require('_pmi_domains.js');
// var referenceURL = pmiDomains.getURL('us', 'dev2');
// var testURL = pmiDomains.getURL('us', 'prod');
// @endcode
module.exports = {
  pmiProdDomains : pmiProdDomains,
  getProdURL: getProdURL,
  getNonProdAcquiaURL: getNonProdAcquiaURL,
  getLocalURL: getLocalURL,
  getNonProdURL: getNonProdURL,
  getURL: getURL,
}
