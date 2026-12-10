// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');
const {
  wrapWithReanimatedMetroConfig
} = require('react-native-reanimated/metro-config');
const { withRozeniteWeb } = require('@rozenite/web/metro');

/** @type {import('expo/metro-config').MetroConfig} */
const expoConfig = getDefaultConfig(__dirname, {
  // [Web-only]: Enables CSS support in Metro.
  isCSSEnabled: true
});

// Metro will resolve the `.wasm` file so Skia can render on Web
expoConfig.resolver.assetExts.push('wasm');

// Wrap the config with React Native Reanimated for reanimated logging
reanimatedConfig = wrapWithReanimatedMetroConfig(expoConfig);

// // Wrap the config with Rozenite for debugging Tanstack query on React Native Web
exportConfig = withRozeniteWeb(reanimatedConfig);

module.exports = reanimatedConfig;
