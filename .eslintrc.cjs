module.exports = {
    root: true,
    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:react/recommended',
        'plugin:react/jsx-runtime',
        'plugin:react-hooks/recommended'
    ],
    env: {
        browser: true,
        es6: true,
        node: true,
    },
    ignorePatterns: ['dist', '*.cjs', '*.d.ts', '*.mjs', 'vite.config.ts', 'lingui.config.ts', '.storybook/*', 'config'],
    parser: '@typescript-eslint/parser',
    parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: __dirname,
        ecmaVersion: 2022,
        sourceType: 'module',
        ecmaFeatures: {
            jsx: true,
        },
    },
    settings: {
        react: {
            version: '18.3.1',
        },
        linkComponents: [
            { name: 'Link', linkAttribute: ['to', 'href'] }, // allows specifying multiple properties if necessary
        ]
    },
    plugins: [
        'react',
        '@typescript-eslint',
        'react-refresh',
        'import-x',
        'react-refresh',
        'simple-import-sort',
        'unused-imports',
    ],
    rules: {
        'react-refresh/only-export-components': [
            'warn',
            { allowConstantExport: true },
        ],

        // import
        'simple-import-sort/imports': 'warn',
        'simple-import-sort/exports': 'warn',
        'unused-imports/no-unused-imports': 'error',
        'import-x/first': 'error',
        'import-x/newline-after-import': 'error',
        'import-x/no-duplicates': 'error',
        'import-x/no-unresolved': 'off',
        'import-x/order': 'off',
        'import-x/extensions': 'off',
        'import-x/no-amd': 'error',
        'import-x/no-extraneous-dependencies': [
            'error',
            {
                devDependencies: true,
                peerDependencies: true,
                optionalDependencies: false,
            },
        ],
        'import-x/no-mutable-exports': 'error',
        'import-x/no-named-default': 'error',
        'import-x/no-named-export': 'off',
        'import-x/no-self-import': 'error',
        'import-x/prefer-default-export': 'off',

        // typescript
        '@typescript-eslint/consistent-type-definitions': ['warn', 'interface'],
        '@typescript-eslint/return-await': ['error', 'in-try-catch'],
        '@typescript-eslint/indent': ['warn', 2],
        '@typescript-eslint/comma-dangle': ['error', 'always-multiline'],
        '@typescript-eslint/object-curly-spacing': ['error', 'always'],
        '@typescript-eslint/no-unused-vars': 'warn',
        '@typescript-eslint/no-var-requires': 'error',
        '@typescript-eslint/no-use-before-define': ['error'],
        '@typescript-eslint/lines-between-class-members': ['error', 'always'],
        '@typescript-eslint/comma-spacing': 'error',
        '@typescript-eslint/ban-ts-comment': 'off',
        '@typescript-eslint/no-explicit-any': 'off',
        '@typescript-eslint/space-infix-ops': 'error',
        '@typescript-eslint/keyword-spacing': 'error',

        //react-hooks
        "react-hooks/rules-of-hooks": "error",
        "react-hooks/exhaustive-deps": "warn",

        // react
        'react/prop-types': 'off',
        'react/react-in-jsx-scope': 'off',
        'react/jsx-tag-spacing': 'error',
        'react/jsx-max-props-per-line': [
            'error',
            {
                maximum: {
                    single: 3,
                    multi: 1,
                },
            },
        ],
        'react/jsx-first-prop-new-line': ['error', 'multiline-multiprop'],
        'react/jsx-sort-props': [
            'warn',
            {
                callbacksLast: true,
                shorthandFirst: true,
                multiline: 'last',
                reservedFirst: true,
                noSortAlphabetically: true,
            },
        ],
        'react/jsx-indent': [
            'error',
            2,
            {
                indentLogicalExpressions: true,
            },
        ],
        'react/jsx-indent-props': ['error', 2],
        'react/jsx-closing-tag-location': 'error',
        'react/jsx-closing-bracket-location': 'error',
        'react/jsx-wrap-multilines': [
            'error',
            {
                declaration: 'parens-new-line',
                assignment: 'parens-new-line',
                return: 'parens-new-line',
                arrow: 'parens-new-line',
                condition: 'parens-new-line',
                logical: 'parens-new-line',
                prop: 'ignore',
            },
        ],
        quotes: [ 'warn', 'single' ],
        'react/jsx-one-expression-per-line': [
            'warn',
            {
                allow: 'single-child',
            },
        ],
        'react/jsx-boolean-value': ['error', 'never'],
        'react/jsx-no-useless-fragment': [
            'warn',
            {
                allowExpressions: true,
            },
        ],
        'react/self-closing-comp': [
            'warn',
            {
                component: true,
                html: true,
            },
        ],
        'react/display-name': 'off',
        'react/jsx-curly-brace-presence': ['error', 'never'],
        'react/jsx-key': 'error',

        // other
        'max-len': [
            'warn',
            {
                code: 120,
                ignoreStrings: true,
                ignorePattern: '^\\s*var\\s.+=\\s*require\\s*\\(',
                ignoreUrls: true,
            },
        ],
        'newline-before-return': 'warn',
        'no-console': ['warn', { allow: ['error'] }],
        semi: ['error', 'never'],
        'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0, maxBOF: 0 }],
        'no-trailing-spaces': 'error',
        'object-shorthand': 'error',
        'no-multi-spaces': 'error',
        'no-useless-rename': 'error',
        'eol-last': 'error',
        'arrow-spacing': 'error',
    },
}
