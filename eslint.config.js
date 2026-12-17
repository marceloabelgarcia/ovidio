import boundaries from 'eslint-plugin-boundaries'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import tseslint from 'typescript-eslint'

const core = { element: { type: 'core' } }
const uncle = { element: { type: 'uncle' } }
const geography = { element: { type: 'geography' } }
const app = { element: { type: 'app' } }
const sameGeography = { element: { type: 'geography', captured: { name: '{{ from.element.captured.name }}' } } }

const layers = ['core', 'primitives', 'containers', 'widgets']
const throughIndex = 'Desde afuera de una capa se importa por su index.'
const direct = 'Adentro de una capa se importa directo, no por su index.'
const deep = (layer) => ({ regex: `^catalog/[\\w-]+/${layer}/${layer === 'widgets' ? '(?!examples$)' : ''}`, message: throughIndex })
const index = (layer) => ({ regex: `^catalog/[\\w-]+/${layer}${layer === 'widgets' ? '(/examples)?' : ''}$`, message: direct })
const form = (patterns) => ({ 'no-restricted-imports': ['error', { patterns }] })

export default [
  {
    files: ['src/**/*.ts'],
    languageOptions: { parser: tseslint.parser },
    plugins: { boundaries },
    settings: {
      'import/resolver': { typescript: { project: './tsconfig.json' } },
      'boundaries/elements': [
        { type: 'core', pattern: 'src/core', partialMatch: false },
        { type: 'uncle', pattern: 'src/catalog/example', partialMatch: false },
        { type: 'geography', pattern: 'src/catalog/*', capture: ['name'], partialMatch: false },
        { type: 'app', pattern: 'src/app', partialMatch: false },
      ],
    },
    rules: {
      'boundaries/dependencies': ['error', {
        default: 'disallow',
        policies: [
          { from: core, allow: { to: core } },
          { from: geography, allow: { to: core } },
          { from: geography, allow: { to: sameGeography } },
          { from: uncle, allow: { to: { element: { types: ['core', 'geography', 'uncle'] } } } },
          { from: app, allow: { to: { element: { types: ['core', 'geography', 'uncle', 'app'] } } } },
        ],
      }],
    },
  },
  {
    files: ['src/catalog/**/*.ts', 'src/app/**/*.ts'],
    plugins: { 'simple-import-sort': simpleImportSort },
    rules: {
      'simple-import-sort/imports': ['error', {
        groups: [[
          '^\\u0000',
          '^node:',
          '^@?\\w',
          '^core/',
          '^catalog/[\\w-]+/core',
          '^catalog/[\\w-]+/primitives',
          '^catalog/[\\w-]+/containers',
          '^catalog/[\\w-]+/widgets',
          '^catalog/[\\w-]+/example',
          '^catalog/example',
          '^\\.',
        ]],
      }],
      'simple-import-sort/exports': 'error',
      'comma-spacing': 'error',
      ...form(layers.map(deep)),
    },
  },
  ...layers.map((layer) => ({
    files: [`src/catalog/*/${layer}/**/*.ts`],
    rules: form([...layers.filter((other) => other !== layer).map(deep), index(layer)]),
  })),
]
