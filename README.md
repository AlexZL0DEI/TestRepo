1. Manualy update backstop_data/engine_scripts/onBefore.js with correct domain and CF cookie values.

2. Run `backstop reference --configPath=[path_to_scenario]`
e.g. `backstop reference --configPath=scenarios/pmi_landing.js`

3. Scenarious to run before production release:
- pmi_landing.js (required)
- pmi_us/smoke.js (required) - US Gate + self-auth user
- pmi_au/smoke_hcp.js (required) - AU Gate + self-auth user

4. Optional scenarious:
- old_search.js (optional medium)
- pmi_us/hcp_search.js (optional medium, remove cookies.json file before run)
- pmi_us/patient_search.js (optional medium, remove cookies.json file before run)
- pmi_au/smoke_grv.js
- pmi_au/smoke_patient.js

5. Other scenarious non required, use as needed:
- pmi_us/medpage_hcp.js (go over all medpages)
- pmi_us/medpage_hcp_section.js (go over all medpages)
- pmi_us/medpage_patient.js (go over all medpages)
- pmi_au/smoke_non_auth.js
- pmi_nz/* (please note it is not completed)

6. Scenarios:
* US dev/prod smoke:
  * Make sure refURL and testURL properly set in smoke.js and self_login.js
  * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
  * Run backstop reference --configPath=scenarios/pmi_us/smoke.js
  * Cleanup cookies.js (leave `[]`)
  * Run backstop test --configPath=scenarios/pmi_us/self_login.js
  * Ignore failed result
  * Run backstop test --configPath=scenarios/pmi_us/smoke.js

* US dev/prod hcp_search:
  * Make sure refURL and testURL properly set in hcp_search.js and self_login.js
  * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
  * Run backstop reference --configPath=scenarios/pmi_us/hcp_search.js
  * Cleanup cookies.js (leave `[]`)
  * Run backstop test --configPath=scenarios/pmi_us/self_login.js
  * Ignore failed result
  * Run backstop test --configPath=scenarios/pmi_us/hcp_search.js

* US dev/prod patient_search:
  * Make sure refURL and testURL properly set in patient_search.js and patient_login.js
  * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
  * Run backstop reference --configPath=scenarios/pmi_us/patient_search.js
  * Cleanup cookies.js (leave `[]`)
  * Run backstop test --configPath=scenarios/patient_login.js
  * Ignore failed result
  * Run backstop test --configPath=scenarios/pmi_us/patient_search.js

* AU dev/prod smoke_patient.js
  * Make sure refURL and testURL properly set in smoke_patient.js and patient_login.js
  * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
  * Run backstop reference --configPath=scenarios/pmi_au/smoke_patient.js
  * Cleanup cookies.js (leave `[]`)
  * Run backstop test --configPath=scenarios/patient_login.js
  * Ignore failed result
  * Run backstop test --configPath=scenarios/pmi_au/smoke_patient.js

* AU dev/prod smoke_hcp.js
  * Make sure refURL and testURL properly set in smoke_hcp.js and limited_access_login.js
  * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
  * Run backstop reference --configPath=scenarios/pmi_au/smoke_hcp.js
  * Cleanup cookies.js (leave `[]`)
  * Run backstop test --configPath=scenarios/limited_access_login.js
  * Ignore failed result
  * Run backstop test --configPath=scenarios/pmi_au/smoke_hcp.js

* AU dev/prod smoke_grv.js
  * Make sure refURL and testURL properly set in smoke_grv.js and grv_login.js
  * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
  * Validate name and pass in grv_login.js
  * Run backstop reference --configPath=scenarios/grv_login.js
  * Run backstop reference --configPath=scenarios/pmi_au/smoke_grv.js
  * Cleanup cookies.js (leave `[]`)
  * Validate name and pass in grvLogin.js
  * Run backstop test --configPath=scenarios/grv_login.js
  * Run backstop test --configPath=scenarios/pmi_au/smoke_grv.js

* CA dev/prod smoke_patient.js
  * Make sure refURL and testURL properly set in smoke_patient.js and patient_login.js
  * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
  * Run backstop reference --configPath=scenarios/patient_login.js
  * Run backstop reference --configPath=scenarios/pmi_ca/smoke_patient.js
  * Cleanup cookies.js (leave `[]`)
  * Run backstop test --configPath=scenarios/patient_login.js
  * Ignore failed result
  * Run backstop test --configPath=scenarios/pmi_ca/smoke_patient.js

* CA dev/prod smoke_hcp.js
  * Make sure refURL and testURL properly set in smoke_hcp.js and limited_access_login.js
  * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
  * Run backstop reference --configPath=scenarios/limited_access_login.js
  * Run backstop reference --configPath=scenarios/pmi_ca/smoke_hcp.js
  * Cleanup cookies.js (leave `[]`)
  * Run backstop test --configPath=scenarios/limited_access_login.js
  * Ignore failed result
  * Run backstop test --configPath=scenarios/pmi_ca/smoke_hcp.js

* CA dev/prod smoke_grv.js
  * Make sure refURL and testURL properly set in smoke_grv.js and grv_login.js
  * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
  * Validate name and pass in grv_login.js
  * Run backstop reference --configPath=scenarios/grv_login.js
  * Run backstop reference --configPath=scenarios/pmi_ca/smoke_grv.js
  * Cleanup cookies.js (leave `[]`)
  * Validate name and pass in grvLogin.js
  * Run backstop test --configPath=scenarios/grv_login.js
  * Run backstop test --configPath=scenarios/pmi_au/smoke_grv.js

* FR smoke
 * Make sure folderName properly set in smoke.js to "fr_smoke"
 * Make sure refURL and testURL properly set in smoke.js
 * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
 * Run backstop reference --configPath=scenarios/pmi_fr/smoke.js
 * Cleanup cookies.js (leave `[]`)
 * Run backstop test --configPath=scenarios/pmi_fr/smoke_grv.js

* FR smoke HCP self
 * Make sure folderName properly set in smoke.js to "fr_smoke_hcp"
 * Make sure refURL and testURL properly set in smoke.js and limited_access_login.js
 * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
 * Run backstop reference --configPath=scenarios/limited_access_login.js
 * Run backstop reference --configPath=scenarios/pmi_fr/smoke.js
 * Cleanup cookies.js (leave `[]`)
 * Run backstop test --configPath=scenarios/limited_access_login.js
 * Ignore failed result
 * Run backstop test --configPath=scenarios/pmi_fr/smoke.js

* FR smoke HCP GRV
 * Make sure folderName properly set in smoke.js to "fr_smoke_grv"
 * Make sure refURL and testURL properly set in smoke.js and grv_login.js
 * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
 * Validate name and pass in grv_login.js
 * Run backstop reference --configPath=scenarios/grv_login.js
 * Run backstop reference --configPath=scenarios/pmi_fr/smoke.js
 * Cleanup cookies.js (leave `[]`)
 * Validate name and pass in grvLogin.js
 * Run backstop test --configPath=scenarios/grv_login.js
 * Run backstop test --configPath=scenarios/pmi_fr/smoke.js

* FR smoke Patient
 * Make sure folderName properly set in smoke.js to "fr_smoke_patient"
 * Make sure refURL and testURL properly set in smoke.js and patient_login.js
 * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
 * Run backstop reference --configPath=scenarios/patient_login.js
 * Run backstop reference --configPath=scenarios/pmi_fr/smoke.js
 * Cleanup cookies.js (leave `[]`)
 * Run backstop test --configPath=scenarios/patient_login.js
 * Ignore failed result
 * Run backstop test --configPath=scenarios/pmi_fr/smoke.js

* Drupal login:
 * Make sure refURL and testURL properly set in drupal_login.js
 * Open site in browser, do self login, export cookies to backstop_data/engine_scripts/cookies.js
 * Validate name and pass in drupal_login.js
 * Run backstop reference --configPath=scenarios/drupal_login.js

* Multiple markets landing.
  * Make sure refURL and testURL properly set in pmi_landing.js
