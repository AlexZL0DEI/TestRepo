module.exports = async (page, scenario) => {
  var url = scenario.url;
  await page.goto(url);
  await page.click('a.grv_login_open');
};
