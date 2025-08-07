/**
 * @file
 */

// Underscore is required to work with objects.
global._ = require('underscore');

var pmiBackstopHelper = require('../_pmi_backstopjs_helper.js');
var pmiDomains = require('../_pmi_domains.js');

var refURL = pmiDomains.getURL('au', 'dev4');
var testURL = pmiDomains.getURL('au', 'prod');

var scenarios = [];
var langPrefix = '/en-au/';

var email = '';
var pass = '';

scenarios.push(
  pmiBackstopHelper.createGrvLoginScenario('/', refURL, testURL, email, pass)
);

var config = pmiBackstopHelper.createBackstopJsConfig('data/grv_login', scenarios);

module.exports = config;
