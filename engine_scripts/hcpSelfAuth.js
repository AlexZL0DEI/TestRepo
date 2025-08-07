const fs = require('fs');

module.exports = async (page, scenario) => {
  await page.waitFor(500);
  if (await page.$('body.pmi-denim') !== null) {
    // Triger GRV Login popup.
    if (await page.$('a.grv_login_open') !== null) {
      await page.click('a.grv_login_open');
      await page.waitFor(2000);
    }
  }
  else if (await page.$('.yes-professional a') !== null) {
    await page.click('.yes-professional a');
    // Wait for auth to complete (longest - GRV).
    await page.waitFor(2000);

    // Triger GRV Login popup.
    // if (await page.$('a.grv_login_open') !== null) {
    //   await page.click('a.grv_login_open');
    //   await page.waitFor(2000);
    // }
  }
  // else {
  //   // Triger GRV Login popup.
  //   if (await page.$('a.grv_login_open') !== null) {
  //     await page.click('a.grv_login_open');
  //     await page.waitFor(2000);
  //   }
  // }

  // await page.waitForNavigation();

  const cookiePath = scenario.cookiePath;
  const cookies = await page.cookies();

  await fs.writeFile(cookiePath, JSON.stringify(cookies, null, 2), function(err, result) {

   });
};
