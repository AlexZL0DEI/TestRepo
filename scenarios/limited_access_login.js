/**
 * @file
 */

// Underscore is required to work with objects.
global._ = require('underscore');

var pmiBackstopHelper = require('../_pmi_backstopjs_helper.js');
var pmiDomains = require('../_pmi_domains.js');

var refURL = pmiDomains.getURL('ca', 'prod');
var testURL = pmiDomains.getURL('ca', 'prod');

var scenarios = [];
var langPrefix = '/en-ca/';

scenarios.push(
  pmiBackstopHelper.createSelfLoginScenario(
    langPrefix + 'pmi-user-access/limited-access-set?destination=home',
    refURL,
    testURL
  )
);

var config = pmiBackstopHelper.createBackstopJsConfig('data/limited_access_login', scenarios);

module.exports = config;
