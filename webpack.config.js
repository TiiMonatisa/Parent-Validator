const path = require("path");
const webpack = require("webpack");

module.exports = {
  mode: "production",
  entry: {
    "create/build/index": "./static/create/src/index.js",
    "edit/build/index": "./static/edit/src/index.js",
    "view/build/index": "./static/view/src/index.js",
  },
  output: {
    filename: "[name].js",
    path: path.resolve(__dirname, "static"),
    clean: false,
  },
  optimization: {
    runtimeChunk: false,
    splitChunks: false,
  },
  plugins: [
    new webpack.optimize.LimitChunkCountPlugin({
      maxChunks: 1,
    }),
  ],
};
