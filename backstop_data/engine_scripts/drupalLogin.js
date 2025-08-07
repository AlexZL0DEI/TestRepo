const fs = require('fs');

module.exports = async (page, scenario) => {
  await page.type("input[name='name']", scenario.drupalLoginUserName);
  await page.type("input[name='pass']", scenario.drupalLoginUserPass);
  await page.keyboard.press('Enter');

  await page.waitForNavigation();

  const cookiePath = scenario.cookiePath;
  const cookies = await page.cookies();

  await fs.writeFile(cookiePath, JSON.stringify(cookies, null, 2));
};
