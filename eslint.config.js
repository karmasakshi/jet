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
      '@angular-eslint/template/cyclomatic-complexity': 'off', // Allow templates of any complexity; control flow blocks exceed the limit quickly
      '@angular-eslint/template/i18n': 'off', // Allow text without i18n attributes; Transloco handles translations
      '@angular-eslint/template/no-call-expression': 'off', // Allow function calls in templates; signals are read by calling them
      '@angular-eslint/template/no-inline-styles': 'off', // Allow inline styles in templates; style bindings set runtime sizes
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
      '@angular-eslint/component-max-inline-declarations': 'off', // Allow inline templates and styles of any length; components keep styles in `styles`
      '@angular-eslint/component-selector': [
        // Require kebab-case element selectors prefixed with `jet`
        'error',
        { prefix: 'jet', style: 'kebab-case', type: 'element' },
      ],
      '@angular-eslint/directive-selector': [
        // Require camelCase attribute selectors prefixed with `jet`
        'error',
        { prefix: 'jet', style: 'camelCase', type: 'attribute' },
      ],
      '@angular-eslint/sort-keys-in-type-decorator': 'off', // Allow decorator keys in any order; conflicts with perfectionist/sort-objects
      '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'no-type-imports' }], // Disallow `import type` and inline `type` specifiers
      '@typescript-eslint/default-param-last': 'error', // Require default parameters to be last
      '@typescript-eslint/explicit-function-return-type': 'error', // Require explicit return types on functions
      '@typescript-eslint/explicit-member-accessibility': 'error', // Require access modifiers on class members
      '@typescript-eslint/member-ordering': [
        // Require class members ordered as fields, constructor, then methods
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
      '@typescript-eslint/method-signature-style': ['error', 'property'], // Require property signatures for methods in types
      '@typescript-eslint/naming-convention': [
        // Require consistent casing for identifiers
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
      '@typescript-eslint/no-floating-promises': 'error', // Disallow unhandled promises
      '@typescript-eslint/no-inferrable-types': [
        // Disallow inferrable types except on parameters and properties
        'error',
        { ignoreParameters: true, ignoreProperties: true },
      ],
      '@typescript-eslint/no-shadow': 'error', // Disallow variables shadowing outer-scope variables
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }], // Disallow unused variables except arguments prefixed with `_`
      '@typescript-eslint/no-useless-empty-export': 'error', // Disallow empty `export {}` in modules
      '@typescript-eslint/prefer-enum-initializers': 'error', // Require explicit values for enum members
      '@typescript-eslint/prefer-nullish-coalescing': ['error', { ignoreIfStatements: true }], // Require `??` over `||` except in if statements
      '@typescript-eslint/prefer-readonly': 'error', // Require `readonly` on members never reassigned
      '@typescript-eslint/promise-function-async': 'error', // Require functions returning promises to be `async`
      '@typescript-eslint/require-array-sort-compare': 'error', // Require a compare function for sorting non-string arrays
      '@typescript-eslint/strict-boolean-expressions': 'error', // Disallow non-boolean values in conditions
      '@typescript-eslint/switch-exhaustiveness-check': 'error', // Require switch statements to handle every case
      '@typescript-eslint/unbound-method': ['error', { ignoreStatic: true }], // Disallow unbound methods except static ones
      'arrow-body-style': 'error', // Disallow braces around arrow bodies that can omit them
      curly: 'error', // Require braces around all control statement bodies
      'default-case-last': 'error', // Require `default` to be the last switch case
      eqeqeq: 'error', // Require `===` and `!==` over `==` and `!=`
      'logical-assignment-operators': ['error', 'never'], // Disallow logical assignment operators like `??=`
      'max-depth': 'error', // Disallow blocks nested deeper than 4 levels
      'no-alert': 'error', // Disallow `alert`, `confirm` and `prompt`
      'no-console': 'error', // Disallow `console` calls
      'no-else-return': ['error', { allowElseIf: false }], // Disallow `else` and `else if` after `return`
      'no-implicit-coercion': 'error', // Disallow implicit type conversions like `!!x` and `+x`
      'no-inline-comments': 'error', // Disallow comments on the same line as code
      'no-lonely-if': 'error', // Disallow `if` as the only statement in an `else` block
      'no-nested-ternary': 'error', // Disallow nested ternary expressions
      'no-param-reassign': 'error', // Disallow reassigning function parameters
      'no-promise-executor-return': 'error', // Disallow returning values from promise executors
      'no-restricted-syntax': [
        // Disallow TS `private` in favor of ES `#` private
        'error',
        {
          message: 'Use ES Private (#) instead of TS Private (private).',
          selector:
            "AccessorProperty[accessibility='private'], MethodDefinition[accessibility='private'], PropertyDefinition[accessibility='private'], TSParameterProperty[accessibility='private']",
        },
      ],
      'no-return-assign': 'error', // Disallow assignments in `return` statements
      'no-unmodified-loop-condition': 'error', // Disallow loop conditions that never change
      'no-unneeded-ternary': 'error', // Disallow ternaries replaceable by simpler expressions
      'no-useless-computed-key': 'error', // Disallow unnecessary computed keys
      'no-useless-rename': 'error', // Disallow renaming to the same name
      'no-useless-return': 'error', // Disallow redundant `return` statements
      'object-shorthand': 'error', // Require shorthand for object properties and methods
      'perfectionist/sort-arrays': [
        // Require `imports` arrays sorted alphabetically
        'error',
        {
          useConfigurationIf: {
            matchesAstSelector: "Property[key.name='imports'] > ArrayExpression.value",
          },
        },
      ],
      'perfectionist/sort-classes': 'off', // Allow class members in any order; conflicts with @typescript-eslint/member-ordering
      'perfectionist/sort-exports': 'off', // Allow exports in any order; prettier-plugin-organize-imports sorts them
      'perfectionist/sort-imports': 'off', // Allow imports in any order; prettier-plugin-organize-imports sorts them
      'perfectionist/sort-named-exports': 'off', // Allow named exports in any order; prettier-plugin-organize-imports sorts them
      'perfectionist/sort-named-imports': 'off', // Allow named imports in any order; prettier-plugin-organize-imports sorts them
      'prefer-object-has-own': 'error', // Require `Object.hasOwn` over `hasOwnProperty`
      'prefer-template': 'error', // Require template literals over string concatenation
    },
  },
]);
