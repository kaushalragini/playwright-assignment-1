// playwright.config.js
const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  use: {
    baseURL: "https://eventhub.rahulshettyacademy.com",
  },
});
