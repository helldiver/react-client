
const path = require('path');
const webpack = require('webpack');

module.exports = {
  mode: 'development',
  entry: './src/index.tsx',
  devtool: 'inline-source-map',
  module: {
    rules: [
      {
        test: /\.(gif|png|jpe?g|svg)$/i,
        use: [
          'file-loader'
        ],
      },
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'cache-loader'
          },
          {
            loader: 'thread-loader'
          }, 
          {
            loader: 'babel-loader',
            options: {
              presets: [
                ['env', { modules: false }],
                // ['react']
              ],
              plugins: [
                'transform-runtime',
                'lodash',
                'syntax-dynamic-import',
                [
                  'styled-components',
                  {
                    preprocess: false,
                    ssr: true
                  }
                ]
              ],
              env: {
                development: {
                  plugins: ['react-hot-loader/babel']
                }
              }
            }
          },
          {
            loader: 'ts-loader',
            options: {
              configFile: 'tsconfig.json',
              transpileOnly: true,
              happyPackMode: true
            }
          }
        ],
      }
    ]
  },
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx'],
  },
  output: {
    filename: 'index.bundle.js',
    path: path.resolve(__dirname, 'build')
  },
  devServer: {
    contentBase: path.join(__dirname, 'src'),
    compress: true,
    host: '0.0.0.0',
    port: 8081,
    historyApiFallback: true
  },
  plugins: [
    new webpack.EnvironmentPlugin({
      API_HOST: process.env.API_HOST || '',
      NODERED_API_HOST: process.env.NODERED_API_HOST || 'http://192.168.50.119:1880',
    })
  ]
};
