
/** @type {CodeceptJS.MainConfig} */
export const config = {
  tests: './tests/*_test.js',
  output: './output',

  helpers: {
    Playwright: {
      browser: 'chromium',
      url: 'http://localhost',
      show: false
    }
  },

  include: {
    I: './steps_file.js'
  },

  noGlobals: true,
  plugins: {},
  name: 'Projeto_CodeceptJS'
};
