module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Required for expo-router
      'expo-router/babel',
      // Optional: Add path mapping support
      [
        'module-resolver',
        {
          root: ['./src'],
          alias: {
            '@': './src',
            '@/components': './src/components',
            '@/screens': './src/screens',
            '@/utils': './src/utils',
            '@/models': './src/models',
            '@/services': './src/services',
            '@/state': './src/state',
            '@/localization': './src/localization',
          },
        },
      ],
    ],
  };
};