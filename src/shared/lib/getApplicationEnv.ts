import { getApplicationEnv } from '@ecom-web/libs'

export const { getRequiredEnv, getOptionalEnv } = getApplicationEnv(process.env.APP_NAME)
