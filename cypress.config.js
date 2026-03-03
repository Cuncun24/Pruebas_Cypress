const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: true, // 🎥 Activa grabación de video
  screenshotOnRunFailure: true, // Screenshot automático si falla

  e2e: {
    setupNodeEvents(on, config) {
    },
  },
});