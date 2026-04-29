const requiredEnvVars = [
  'DB_HOST',
  'DB_PORT',
  'DB_USER',
  'DB_PASSWORD',
  'DB_NAME',
  'JWT_SECRET',
];

export type ValidatedEnv = {
  DB_HOST: string;
  DB_PORT: number;
  DB_USER: string;
  DB_PASSWORD: string;
  DB_NAME: string;
  JWT_SECRET: string;
  JWT_EXPIRES?: string;
  PORT?: number;
};

export function validateEnv(config: Record<string, unknown>): ValidatedEnv {
  for (const key of requiredEnvVars) {
    if (!config[key]) {
      throw new Error(`Missing required env var: ${key}`);
    }
  }

  const dbPort = Number(config.DB_PORT);
  if (!Number.isFinite(dbPort) || dbPort <= 0) {
    throw new Error('DB_PORT must be a positive number');
  }

  const port = config.PORT ? Number(config.PORT) : undefined;
  if (config.PORT && (!Number.isFinite(port) || port <= 0)) {
    throw new Error('PORT must be a positive number');
  }

  return {
    DB_HOST: String(config.DB_HOST),
    DB_PORT: dbPort,
    DB_USER: String(config.DB_USER),
    DB_PASSWORD: String(config.DB_PASSWORD),
    DB_NAME: String(config.DB_NAME),
    JWT_SECRET: String(config.JWT_SECRET),
    JWT_EXPIRES: config.JWT_EXPIRES ? String(config.JWT_EXPIRES) : undefined,
    PORT: port,
  };
}
