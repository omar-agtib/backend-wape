import { DataSource, DataSourceOptions } from 'typeorm';
import { getDatabaseConfig } from './config/database.config';

export const AppDataSource = new DataSource({
  ...(getDatabaseConfig() as DataSourceOptions), // ← cast here
  synchronize: false,
  logging: ['query', 'error'],
});
