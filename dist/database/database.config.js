"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.appDataSource = exports.getDatabaseConfig = void 0;
const path_1 = __importDefault(require("path"));
const getDatabaseConfig = () => {
    const isProduction = process.env.NODE_ENV === 'production';
    return {
        type: 'postgres',
        host: process.env.DATABASE_HOST || 'localhost',
        port: parseInt(process.env.DATABASE_PORT || '5432', 10),
        username: process.env.DATABASE_USER || 'postgres',
        password: process.env.DATABASE_PASSWORD || 'postgres',
        database: process.env.DATABASE_NAME || 'wape_erp',
        entities: [path_1.default.join(__dirname, '../**/*.entity{.ts,.js}')],
        migrations: [path_1.default.join(__dirname, '../migrations/*{.ts,.js}')],
        synchronize: !isProduction,
        logging: !isProduction,
        ssl: isProduction ? { rejectUnauthorized: false } : false,
        extra: isProduction
            ? {
                max: 20,
                idleTimeoutMillis: 30000,
                connectionTimeoutMillis: 2000,
            }
            : {},
    };
};
exports.getDatabaseConfig = getDatabaseConfig;
exports.appDataSource = (0, exports.getDatabaseConfig)();
