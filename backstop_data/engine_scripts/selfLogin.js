const fs = require('fs');

module.exports = async (page, scenario) => {
  const cookiePath = scenario.cookiePath;
  const cookies = await page.cookies();

  await fs.writeFile(cookiePath, JSON.stringify(cookies, null, 2));
};
