const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const { GenerateSW } = require('workbox-webpack-plugin');

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'main.[contenthash:8].js',
    assetModuleFilename: 'assets/[name].[contenthash:8][ext]',
    publicPath: './',
    clean: true
  },
  module: {
    rules: [
      { test: /\.scss$/i, use: [MiniCssExtractPlugin.loader, 'css-loader', 'sass-loader'] },
      { test: /\.(png|jpg|jpeg|gif|svg)$/i, type: 'asset/resource' },
      { test: /\.csv$/i, type: 'asset/source' }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({ template: './src/index.html', title: 'Soporte TI' }),
    new MiniCssExtractPlugin({ filename: 'styles.[contenthash:8].css' }),
    new CopyWebpackPlugin({ patterns: [{ from: 'public', to: '.' }] }),
    new GenerateSW({
      swDest: 'service-worker.js',
      clientsClaim: true,
      skipWaiting: true,
      navigateFallback: 'index.html',
      cleanupOutdatedCaches: true
    })
  ],
  performance: { hints: false }
};
