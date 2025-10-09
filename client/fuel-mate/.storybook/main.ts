import type { StorybookConfig } from '@storybook/react-webpack5';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../src/features/**/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@storybook/preset-create-react-app",
    "@storybook/addon-docs"
  ],
  "framework": {
    "name": "@storybook/react-webpack5",
    "options": {}
  },
  // webpackFinal: async (config) => {
  //   config.watchOptions = {
  //     aggregateTimeout: 500,
  //     poll: 1000,
  //     ignored: ["node_modules"],
  //   };
  //   return config;
  // },
  "staticDirs": [
    "../public"
  ]
};
export default config;