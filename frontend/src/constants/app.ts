import { ENV } from '@/config/env';

export const APP_CONFIG = {
  name: ENV.appName,
  env: ENV.appEnv,
  location: 'Hargeisa, Somaliland',
  defaultCurrency: ENV.defaultCurrency,
  secondaryCurrency: ENV.secondaryCurrency,
  timezone: ENV.timezone,
} as const;
