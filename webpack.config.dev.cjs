const { merge } = require('webpack-merge');
const commonConfig = require('./webpack.config.common.cjs');
 const ESLintPlugin = require('eslint-webpack-plugin');


module.exports = merge(commonConfig, {
  mode: 'development',
  devtool: 'inline-source-map',
  devServer: {
    port: 3000,
    hot: true,
    open: true,
    client: { overlay: true }
  },
  plugins: [
    new ESLintPlugin({
       extensions: ['js', 'jsx'],
     })
  ]
})
