const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');
const { join } = require('path');

const isProduction =
  process.env.NX_TASK_TARGET_CONFIGURATION === 'production' ||
  process.env.NODE_ENV === 'production';

module.exports = {
  output: {
    path: join(__dirname, '../dist/server'),
    clean: true,
    ...(process.env.NODE_ENV !== 'production' && {
      devtoolModuleFilenameTemplate: '[absolute-resource-path]',
    }),
  },
  plugins: [
    new NxAppWebpackPlugin({
      target: 'node',
      compiler: 'tsc',
      main: './src/main.ts',
      tsConfig: './tsconfig.app.json',
      assets: ['./src/assets'],
      optimization: isProduction,
      extractLicenses: isProduction,
      outputHashing: 'none',
      sourceMap: !isProduction,
    }),
  ],
};
