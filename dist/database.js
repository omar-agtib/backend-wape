"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const database_config_1 = require("./config/database.config");
exports.AppDataSource = new typeorm_1.DataSource({
    ...(0, database_config_1.getDatabaseConfig)(), // ← cast here
    synchronize: false,
    logging: ['query', 'error'],
});
