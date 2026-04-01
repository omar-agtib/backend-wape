// src/config/database.config.ts
import { DataSourceOptions } from 'typeorm';
import * as path from 'path';

export const getDatabaseConfig = (): DataSourceOptions => {
  const databaseUrl = process.env.DATABASE_URL?.trim();

  if (databaseUrl) {
    return {
      type: 'postgres',
      url: databaseUrl,
      entities: [path.join(__dirname, '../entities/**/*.entity{.ts,.js}')],
      migrations: [],
      synchronize: false,
      migrationsRun: false,
      logging: false,
      dropSchema: true,
      ssl: { rejectUnauthorized: false },
      extra: { max: 15 },
    };
  }

  return {
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'wape_erp',
    entities: [path.join(__dirname, '../entities/**/*.entity{.ts,.js}')],
    migrations: [],
    synchronize: false,
    migrationsRun: false,
    logging: false,
    dropSchema: false,
    ssl: false,
  };
};
