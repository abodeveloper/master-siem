'use strict';

const fs = require('fs');
const chalk = require('chalk');
const typescriptTransform = require('i18next-scanner-typescript');

// 🔧 Constants
const DEFAULT_NS = 'common';

const INPUT_GLOB = [
  'src/**/*.{js,jsx}',
  '!./**/*.spec.{js,jsx}',
  '!./i18n/**',
  '!./node_modules/**'
];

const ATTR_LIST = ['data-i18n'];
const ATTR_EXTENSIONS = ['.html', '.htm'];

const FUNC_LIST = ['i18next.t', 'i18n.t', 't'];
const FUNC_EXTENSIONS = ['.js', '.jsx'];

const TRANS_COMPONENT = 'Trans';
const TRANS_EXTENSIONS = ['.js', '.jsx'];

const LANGUAGES = ['ru', 'uz', 'en'];

const NAMESPACES = [
  DEFAULT_NS,
  'auth',
  'monitoring',
  'administration',
  'services',
  'configuration',
  'reports',
  'inventory',
  'calendar'
];

const DEFAULT_LANGUAGE = 'en';
const RESOURCE_PATH = 'public/locales/{{lng}}/{{ns}}.json';

const DEFAULT_VALUE_FN = (lng = DEFAULT_LANGUAGE, _ns = DEFAULT_NS, key = '') =>
  lng === DEFAULT_LANGUAGE ? key : '';

// 📦 Config
module.exports = {
  input: INPUT_GLOB,
  output: './',
  options: {
    debug: true,
    sort: true,
    plural: true,
    removeUnusedKeys: false,

    attr: {
      list: ATTR_LIST,
      extensions: ATTR_EXTENSIONS
    },

    func: {
      list: FUNC_LIST,
      extensions: FUNC_EXTENSIONS
    },

    trans: {
      component: TRANS_COMPONENT,
      i18nKey: 'i18nKey',
      defaultsKey: 'defaults',
      extensions: TRANS_EXTENSIONS,
      // @ts-ignore
      fallbackKey: (ns, value) => value
    },

    lngs: LANGUAGES,
    ns: NAMESPACES,
    defaultLng: DEFAULT_LANGUAGE,
    defaultNs: DEFAULT_NS,
    defaultValue: DEFAULT_VALUE_FN,

    resource: {
      loadPath: RESOURCE_PATH,
      savePath: RESOURCE_PATH,
      jsonIndent: 2,
      lineEnding: '\n'
    },

    nsSeparator: ':',
    keySeparator: false,

    interpolation: {
      prefix: '{{',
      suffix: '}}'
    }
  },

  // @ts-ignore
  transform: typescriptTransform({
    extensions: ['.ts', '.tsx'],
    tsOptions: {
      target: 'es2017'
    },
    // @ts-ignore
    customTransform: (outputText, file, enc, done) => {
      'use strict';
      const content = fs.readFileSync(file.path, enc);
      let count = 0;

      // @ts-ignore
      parser.parseFuncFromString(content, { list: FUNC_LIST }, (key, options) => {
        if (key) {
          // @ts-ignore
          parser.set(
            key,
            Object.assign({}, options, {
              nsSeparator: false,
              keySeparator: false
            })
          );
          count++;
        }
      });

      if (count > 0) {
        console.log(
          `i18next-scanner: count=${chalk.cyan(count)}, file=${chalk.yellow(
            JSON.stringify(file.relative)
          )}`
        );
      }

      done();
    }
  })
};
