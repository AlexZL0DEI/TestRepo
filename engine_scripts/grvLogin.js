const fs = require('fs');

module.exports = async (page, scenario) => {
  await page.click('a.grv_login_open');

  await page.waitForSelector('#capture_signIn_traditionalSignIn_emailAddress');
  await page.focus('#capture_signIn_traditionalSignIn_emailAddress');
  await page.type('#capture_signIn_traditionalSignIn_emailAddress', scenario.email);

  await page.waitForSelector('#capture_signIn_traditionalSignIn_password');
  await page.focus('#capture_signIn_traditionalSignIn_emailAddress');
  await page.type('#capture_signIn_traditionalSignIn_password', scenario.pass);

  await page.focus('#capture_signIn_traditionalSignIn_emailAddress');
  await page.type('#capture_signIn_traditionalSignIn_emailAddress', scenario.email);

  await page.waitForSelector('#capture_signIn_traditionalSignIn_signInButton');
  await page.focus('#capture_signIn_traditionalSignIn_signInButton');
  await page.click('#capture_signIn_traditionalSignIn_signInButton');

  await page.waitForNavigation();

  const cookiePath = scenario.cookiePath;
  const cookies = await page.cookies();

  await fs.writeFile(cookiePath, JSON.stringify(cookies, null, 2));
}
