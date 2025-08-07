/**
 * @file
 * Helper: store all password in on place. Do not commit real passwords.
 */

// Credentials for simple user (drupal login).
// var drupalLoginUserName = "";
// var drupalLoginUserPass = "";

// Production has different password.
// var drupalLoginUserPassOnProd = "";

// Temporary here.
// If isProd is set - production password should be user for prod URL.
// TODO - rename to "useProdCreds".
var isProd = true;
// If drupalLogin is set to FALSE - login scenario will be ignore (404).
// TODO - rename to "allowDrupalLogin".
var drupalLogin = true;

// Medinfo specific - regression level (deep). TODO - improve.
//   - 0: run full tests.
//   - 1: run only one breakpoint (desktop)
//   - 2: run only 1st scenario per market one breakpoint (desktop)
var regressionLevel = 1;

// Example of use:
// @code
// var pmiAuth = require('_pmi_auth.js');
// var baseAuthPfizer = pmiAuth.baseAuthPfizer;
// @endcode
module.exports = {
  // drupalLoginUserName: drupalLoginUserName,
  // drupalLoginUserPass: drupalLoginUserPass,
  // drupalLoginUserPassOnProd: drupalLoginUserPassOnProd,
  // isProd: isProd,
  // drupalLogin: drupalLogin,
  regressionLevel: regressionLevel,
}
