const sass = require("sass");

module.exports = {
  css: {
    loaderOptions: {
      sass: {
        implementation: sass,
        prependData: `
            @import "@/assets/styles/scss/main.scss";
          `,
      },
      scss: {
        implementation: sass,
      },
    },
  },
  configureWebpack: {
    devtool: "source-map",
  },
};
