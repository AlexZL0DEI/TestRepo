/**
 * @file
 */

// Underscore is required to work with objects.
global._ = require('underscore');

var pmiBackstopHelper = require('../_pmi_backstopjs_helper.js');
var pmiDomains = require('../_pmi_domains.js');

var refURL = pmiDomains.getURL('us', 'dev4');
var testURL = pmiDomains.getURL('us', 'prod');

var scenarios = [];

var name = '';
var pass = '';

scenarios.push(
  pmiBackstopHelper.createDrupalLoginScenario(
    refURL, testURL, name, pass
  )
);

var config = pmiBackstopHelper.createBackstopJsConfig('data/drupal_login', scenarios);

module.exports = config;
