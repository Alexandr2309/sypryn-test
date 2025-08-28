module.exports = {
  root: true,
  extends: [
    'stylelint-config-standard-scss',
  ],
  rules: {
    'string-quotes': 'single',
    'custom-property-pattern': null,
    'selector-class-pattern': '[a-z-_]+',
    'scss/no-global-function-names': null,
    'selector-pseudo-class-no-unknown': null,
    'property-no-vendor-prefix': null,
  },
};
