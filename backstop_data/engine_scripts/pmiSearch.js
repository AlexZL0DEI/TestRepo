const fs = require('fs');

module.exports = async (page, scenario) => {
  const cookiesString = await fs.readFileSync('./cookies.json');
  const cookies = JSON.parse(cookiesString);
  const setCookies = async () => {
    return Promise.all(
      cookies.map(async (cookie) => {
        await page.setCookie(cookie);
      })
    );
  };
  await setCookies();

  var medication = 'LYRICA';
  var keywords = 'Dose modification';

  if (scenario.medication) {
    medication = scenario.medication;
  }
  if (scenario.keywords) {
    keywords = scenario.keywords;
  }
  var url = scenario.url;
  // var url = scenario.referenceUrl;

  await page.goto(url);

  await page.type("input[name='medication_name']", medication);
  await page.type("input[name='keywords']", keywords);

  await page.keyboard.press('Enter');

  await page.waitForNavigation();
}
