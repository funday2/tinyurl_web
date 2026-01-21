const PROXY_CONFIG = {
  '/api/*': {
    target: 'http://ifconsole',
    pathRewrite: {
      "^/api": ""
    },
    secure: false,
    changeOrigin: true,
  },
  // '/console/*': {
  //   target: 'http://ifconsole',
  //   pathRewrite: {
  //     "^/console": ""
  //   },
  //   secure: false,
  //   changeOrigin: true,
  // }
};

module.exports = PROXY_CONFIG;
