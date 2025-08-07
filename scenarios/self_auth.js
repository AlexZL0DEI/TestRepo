/**
 * @file
 */

// Underscore is required to work with objects.
global._ = require('underscore');

var pmiBackstopHelper = require('../_pmi_backstopjs_helper.js');
var pmiDomains = require('../_pmi_domains.js');

var refURL = pmiDomains.getURL('uk', 'prod');
var testURL = pmiDomains.getURL('uk', 'prod');

var scenarios = [];

scenarios.push(
  pmiBackstopHelper.createSelfLoginScenario(
    '/home', refURL, testURL
  )
);

var config = pmiBackstopHelper.createBackstopJsConfig('data/self_auth', scenarios);

module.exports = config;
