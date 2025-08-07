const fs = require('fs');

module.exports = async (page, scenario) => {
  await require('./loadCookies')(page, scenario);
};
