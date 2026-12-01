// Configure module-resolver with Babel using these options
// const moduleResolverPluginOptions = {
//   root: ['./'],

//   alias: {
//     '@': './',
//   },
// }

module.exports = function (/** @type {import('@babel/core').ConfigAPI} */ api) {
  api.cache(true);

  /** @type {import('@babel/core').TransformOptions} */
  const config = {
    presets: ['babel-preset-expo'],
    plugins: [
      // ['module-resolver', moduleResolverPluginOptions],
      [
        'react-native-unistyles/plugin',
        {
          root: 'src'
        }
      ],
      'react-native-worklets/plugin' // This is needed for React-Native-Reanimated and Skia rendering
    ]
  };

  return config;
};
