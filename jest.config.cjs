module.exports = {
  testEnvironment: 'node',

  transform: {
    '^.+\\.[cm]?jsx?$': 'babel-jest',
  },

  // Разрешаем транспилить ESM-пакеты, которые ломают Jest при require()
  transformIgnorePatterns: [
    '/node_modules/(?!(' +
      [
        'jsdom',
        'parse5',
        '@exodus/bytes',
        'html-encoding-sniffer',
      ].join('|') +
    ')/)',
  ],
};
