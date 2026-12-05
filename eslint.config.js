// @ts-check
const eslint = require('@eslint/js');
const angular = require('angular-eslint');
const perfectionist = require('eslint-plugin-perfectionist');
const { defineConfig, globalIgnores } = require('eslint/config');
const tseslint = require('typescript-eslint');

module.exports = defineConfig([
  globalIgnores([
    './dist',
    './src/app/svgs',
    './src/app/types/supabase/database.type.ts',
    './supabase',
    './transloco.config.ts',
  ]),
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateAll],
    rules: {
      '@angular-eslint/template/cyclomatic-complexity': 'off',
      '@angular-eslint/template/i18n': 'off',
      '@angular-eslint/template/no-call-expression': 'off',
      '@angular-eslint/template/no-inline-styles': 'off',
    },
  },
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylisticTypeChecked,
      angular.configs.tsAll,
      perfectionist.configs['recommended-alphabetical'],
    ],
    languageOptions: { parserOptions: { projectService: true } },
    rules: {
      '@angular-eslint/component-max-inline-declarations': 'off',
      '@angular-eslint/component-selector': [
        'error',
        { prefix: 'jet', style: 'kebab-case', type: 'element' },
      ],
      '@angular-eslint/directive-selector': [
        'error',
        { prefix: 'jet', style: 'camelCase', type: 'attribute' },
      ],
      '@angular-eslint/sort-keys-in-type-decorator': 'off',
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/explicit-member-accessibility': 'error',
      '@typescript-eslint/member-ordering': [
        'error',
        {
          default: {
            memberTypes: [
              '#private-instance-field',
              'protected-instance-field',
              'public-instance-field',
              'constructor',
              'public-instance-method',
              'protected-instance-method',
              '#private-instance-method',
            ],
          },
        },
      ],
      '@typescript-eslint/naming-convention': [
        'error',
        { format: ['camelCase'], leadingUnderscore: 'forbid', selector: 'default' },
        { format: ['PascalCase'], leadingUnderscore: 'forbid', selector: 'enumMember' },
        { format: null, selector: 'objectLiteralProperty' },
        {
          format: ['camelCase'],
          leadingUnderscore: 'require',
          modifiers: ['unused'],
          selector: 'parameter',
        },
        { format: ['PascalCase'], leadingUnderscore: 'forbid', selector: 'typeLike' },
        { format: null, selector: 'typeProperty' },
        {
          format: ['camelCase', 'UPPER_CASE'],
          leadingUnderscore: 'forbid',
          modifiers: ['const'],
          selector: 'variable',
        },
      ],
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-inferrable-types': [
        'error',
        { ignoreParameters: true, ignoreProperties: true },
      ],
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/prefer-nullish-coalescing': ['error', { ignoreIfStatements: true }],
      '@typescript-eslint/prefer-readonly': 'error',
      '@typescript-eslint/promise-function-async': 'error',
      '@typescript-eslint/strict-boolean-expressions': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      '@typescript-eslint/unbound-method': ['error', { ignoreStatic: true }],
      'arrow-body-style': 'error',
      curly: 'error',
      'default-case-last': 'error',
      eqeqeq: 'error',
      'logical-assignment-operators': ['error', 'never'],
      'max-depth': 'error',
      'no-alert': 'error',
      'no-console': 'error',
      'no-else-return': ['error', { allowElseIf: false }],
      'no-inline-comments': 'error',
      'no-lonely-if': 'error',
      'no-nested-ternary': 'error',
      'no-param-reassign': 'error',
      'no-promise-executor-return': 'error',
      'no-restricted-syntax': [
        'error',
        {
          message: 'Use ES Private (#) instead of TS Private (private).',
          selector:
            "AccessorProperty[accessibility='private'], MethodDefinition[accessibility='private'], PropertyDefinition[accessibility='private'], TSParameterProperty[accessibility='private']",
        },
      ],
      'no-return-assign': 'error',
      'no-unmodified-loop-condition': 'error',
      'no-unneeded-ternary': 'error',
      'no-useless-computed-key': 'error',
      'no-useless-rename': 'error',
      'no-useless-return': 'error',
      'object-shorthand': 'error',
      'perfectionist/sort-arrays': [
        'error',
        {
          useConfigurationIf: {
            matchesAstSelector: "Property[key.name='imports'] > ArrayExpression.value",
          },
        },
      ],
      'perfectionist/sort-classes': 'off',
      'perfectionist/sort-exports': 'off',
      'perfectionist/sort-imports': 'off',
      'perfectionist/sort-named-exports': 'off',
      'perfectionist/sort-named-imports': 'off',
      'prefer-object-has-own': 'error',
      'prefer-template': 'error',
    },
  },
]);
