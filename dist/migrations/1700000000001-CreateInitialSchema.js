"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateInitialSchema1700000000001 = void 0;
class CreateInitialSchema1700000000001 {
    constructor() {
        this.name = 'CreateInitialSchema1700000000001';
    }
    async up(queryRunner) {
        // 1. Create the enum type FIRST
        await queryRunner.query(`
      CREATE TYPE "user_role_enum" AS ENUM ('admin', 'manager', 'employee', 'viewer')
    `);
        // 2. Now create the table referencing it
        await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "firstName" varchar(255) NOT NULL,
        "lastName" varchar(255) NOT NULL,
        "email" varchar(255) NOT NULL UNIQUE,
        "password" varchar NOT NULL,
        "role" "user_role_enum" NOT NULL DEFAULT 'employee',
        "phone" varchar(20),
        "avatar" varchar,
        "bio" text,
        "status" varchar DEFAULT 'active',
        "lastLogin" TIMESTAMP,
        "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      CREATE INDEX idx_email ON "users"(email);
      CREATE INDEX idx_status ON "users"(status);
    `);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "user_role_enum"`);
    }
}
exports.CreateInitialSchema1700000000001 = CreateInitialSchema1700000000001;
