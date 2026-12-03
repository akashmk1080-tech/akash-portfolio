const appJson = require('./app.json');

module.exports = () => {
  const isGitHubPages = process.env.GITHUB_PAGES === 'true';

  return {
    ...appJson.expo,
    experiments: {
      ...(appJson.expo.experiments || {}),
      ...(isGitHubPages ? { baseUrl: '/akash-portfolio' } : {}),
    },
  };
};
