// webpack.config.js
// Webpack reads this file to learn where to start and where to put the result.
import path from "node:path";

export default {
  mode: "development",
  // Start from the HTML file. Webpack follows its <script> tag to index.js,
  // then follows every import from there.
  entry: "./src/index.html",
  output: {
    module: true,
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true, // empty dist before each build so old files do not pile up
  },
  // Makes browser errors point at the real source files, not the bundle.
  devtool: "eval-source-map",
  devServer: {
    watchFiles: ["./src/index.html"],
  },
  module: {
    rules: [
      {
        // An image imported in JavaScript becomes a file in dist,
        // and the import gives back the path to it.
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/resource",
      },
    ],
  },
};
