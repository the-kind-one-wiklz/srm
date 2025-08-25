import { getOptionalEnv } from '../lib/getApplicationEnv'

export const APP_ENVS = {
  authUrl: getOptionalEnv('WEB_APP_AUTH_URL'),
  clientId: getOptionalEnv('WEB_APP_CLIENT_ID'),
  appName: getOptionalEnv('APP_NAME'),
  appVersion: getOptionalEnv('APP_VERSION'),
  graphQLUrl: getOptionalEnv('WEB_APP_GRAPHQL_SERVER_URL'),
  sentryDSN: getOptionalEnv('WEB_APP_SENTRY_DSN'),
  apolloDevTools: getOptionalEnv('WEB_APP_APOLLO_DEV_TOOLS'),
  environment: getOptionalEnv('API_ENVIRONMENT'),
  nodeEnv: getOptionalEnv('NODE_ENV'),
  stand: getOptionalEnv('WEB_APP_STAND'),

  // Menu links
  assortmentManagementDocsUrl: getOptionalEnv('WEB_APP_ASSORTMENT_MANAGEMENT_DOCS_URL'),
  prodmanUrl: getOptionalEnv('WEB_APP_PRODMAN_URL'),
  amatrixUrl: getOptionalEnv('WEB_APP_AMATRIX_URL'),
  amatrixChangesUrl: getOptionalEnv('WEB_APP_AMATRIX_CHANGES_URL'),

  // Export examples urls
  priceListCompactExportExampleUrl: getOptionalEnv('WEB_APP_PRICE_LIST_COMPACT_EXPORT_EXAMPLE_URL'),
  priceListPositionChangesExportExampleUrl: getOptionalEnv('WEB_APP_PRICE_LIST_POSITION_CHANGES_EXPORT_EXAMPLE_URL'),

  priceListImportTemplateUrl: getOptionalEnv('WEB_APP_PRICE_LIST_IMPORT_TEMPLATE_URL'),
} as const
