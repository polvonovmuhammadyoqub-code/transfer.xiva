module.exports = {
  reactStrictMode: true,
  i18n: {
    locales: ['uz', 'en'],
    defaultLocale: 'uz',
  },
  env: {
    API_URL: process.env.API_URL || 'http://localhost:5000/api',
  },
};