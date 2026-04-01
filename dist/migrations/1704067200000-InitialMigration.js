"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitialMigration1704067200000 = void 0;
class InitialMigration1704067200000 {
    constructor() {
        this.name = 'InitialMigration1704067200000';
    }
    async up(queryRunner) {
        // Create users table
        await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "firstName" character varying NOT NULL,
        "lastName" character varying NOT NULL,
        "email" character varying UNIQUE NOT NULL,
        "password" character varying NOT NULL,
        "role" character varying DEFAULT 'employee',
        "phone" character varying,
        "avatar" character varying,
        "bio" text,
        "status" character varying DEFAULT 'active',
        "lastLogin" TIMESTAMP,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "idx_email" UNIQUE ("email"),
        CONSTRAINT "idx_status" CHECK (status IN ('active', 'inactive', 'suspended'))
      );
      CREATE INDEX "idx_email_users" ON "users" ("email");
      CREATE INDEX "idx_status_users" ON "users" ("status");
    `);
        // Create projects table
        await queryRunner.query(`
      CREATE TABLE "projects" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "name" character varying NOT NULL,
        "description" text,
        "status" character varying DEFAULT 'planning',
        "startDate" date NOT NULL,
        "endDate" date,
        "budget" numeric(10, 2) DEFAULT 0,
        "location" character varying,
        "progress" integer DEFAULT 0,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "createdById" uuid NOT NULL,
        "assignedToId" uuid,
        CONSTRAINT "fk_projects_createdBy" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE CASCADE,
        CONSTRAINT "fk_projects_assignedTo" FOREIGN KEY ("assignedToId") REFERENCES "users"("id") ON DELETE SET NULL
      );
      CREATE INDEX "idx_status_projects" ON "projects" ("status");
      CREATE INDEX "idx_created_by_projects" ON "projects" ("createdById");
    `);
        // Create tasks table
        await queryRunner.query(`
      CREATE TABLE "tasks" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "title" character varying NOT NULL,
        "description" text,
        "status" character varying DEFAULT 'todo',
        "priority" character varying DEFAULT 'medium',
        "dueDate" date NOT NULL,
        "startDate" date,
        "completedDate" date,
        "progress" integer DEFAULT 0,
        "estimatedHours" integer DEFAULT 0,
        "actualHours" integer DEFAULT 0,
        "tags" text[],
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "projectId" uuid NOT NULL,
        "assignedToId" uuid,
        "parentTaskId" uuid,
        CONSTRAINT "fk_tasks_project" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE,
        CONSTRAINT "fk_tasks_assignedTo" FOREIGN KEY ("assignedToId") REFERENCES "users"("id") ON DELETE SET NULL,
        CONSTRAINT "fk_tasks_parentTask" FOREIGN KEY ("parentTaskId") REFERENCES "tasks"("id") ON DELETE CASCADE
      );
      CREATE INDEX "idx_project_id_tasks" ON "tasks" ("projectId");
      CREATE INDEX "idx_status_tasks" ON "tasks" ("status");
      CREATE INDEX "idx_assigned_to_tasks" ON "tasks" ("assignedToId");
    `);
        // Create invoices table
        await queryRunner.query(`
      CREATE TABLE "invoices" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "invoiceNumber" character varying UNIQUE NOT NULL,
        "issueDate" date NOT NULL,
        "dueDate" date NOT NULL,
        "total" numeric(12, 2) DEFAULT 0,
        "taxRate" numeric(5, 2) DEFAULT 0,
        "status" character varying DEFAULT 'draft',
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "projectId" uuid,
        "createdById" uuid NOT NULL,
        CONSTRAINT "fk_invoices_project" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE SET NULL,
        CONSTRAINT "fk_invoices_createdBy" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE CASCADE
      );
      CREATE INDEX "idx_invoiceNumber_invoices" ON "invoices" ("invoiceNumber" UNIQUE);
      CREATE INDEX "idx_status_invoices" ON "invoices" ("status");
    `);
        // Create attachments table
        await queryRunner.query(`
      CREATE TABLE "attachments" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "originalName" character varying NOT NULL,
        "filename" character varying NOT NULL,
        "mimeType" character varying NOT NULL,
        "size" integer NOT NULL,
        "url" character varying NOT NULL,
        "type" character varying NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "projectId" uuid,
        "taskId" uuid,
        CONSTRAINT "fk_attachments_project" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE,
        CONSTRAINT "fk_attachments_task" FOREIGN KEY ("taskId") REFERENCES "tasks"("id") ON DELETE CASCADE
      );
      CREATE INDEX "idx_project_id_attachments" ON "attachments" ("projectId");
      CREATE INDEX "idx_task_id_attachments" ON "attachments" ("taskId");
    `);
        // Create personnel table
        await queryRunner.query(`
      CREATE TABLE "personnel" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "department" character varying NOT NULL,
        "position" character varying NOT NULL,
        "startDate" date NOT NULL,
        "endDate" date,
        "salary" numeric(12, 2) NOT NULL,
        "status" character varying DEFAULT 'active',
        "manager" character varying,
        "notes" text,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "userId" uuid NOT NULL UNIQUE,
        CONSTRAINT "fk_personnel_user" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE
      );
      CREATE INDEX "idx_user_personnel" ON "personnel" ("userId");
    `);
        // Create stocks table
        await queryRunner.query(`
      CREATE TABLE "stocks" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "sku" character varying UNIQUE NOT NULL,
        "name" character varying NOT NULL,
        "description" text,
        "unitPrice" numeric(10, 2) NOT NULL,
        "quantity" integer DEFAULT 0,
        "minimumQuantity" integer DEFAULT 0,
        "category" character varying,
        "supplier" character varying,
        "notes" text,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
      );
      CREATE INDEX "idx_sku_stocks" ON "stocks" ("sku" UNIQUE);
      CREATE INDEX "idx_name_stocks" ON "stocks" ("name");
    `);
        // Create stock movements table
        await queryRunner.query(`
      CREATE TABLE "stock_movements" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "type" character varying DEFAULT 'in',
        "quantity" integer NOT NULL,
        "reference" character varying,
        "reason" character varying DEFAULT 'adjustment',
        "notes" text,
        "movementDate" TIMESTAMP NOT NULL DEFAULT now(),
        "stockId" uuid NOT NULL,
        CONSTRAINT "fk_stock_movements_stock" FOREIGN KEY ("stockId") REFERENCES "stocks"("id") ON DELETE CASCADE
      );
      CREATE INDEX "idx_stock_id_movements" ON "stock_movements" ("stockId");
      CREATE INDEX "idx_movement_date_stocks" ON "stock_movements" ("movementDate");
    `);
        // Create subscriptions table
        await queryRunner.query(`
      CREATE TABLE "subscriptions" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "plan" character varying NOT NULL,
        "tier" character varying DEFAULT 'free',
        "price" numeric(12, 2) DEFAULT 0,
        "startDate" date NOT NULL,
        "endDate" date,
        "status" character varying DEFAULT 'active',
        "notes" text,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "userId" uuid NOT NULL,
        CONSTRAINT "fk_subscriptions_user" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE
      );
      CREATE INDEX "idx_user_subscriptions" ON "subscriptions" ("userId");
      CREATE INDEX "idx_status_subscriptions" ON "subscriptions" ("status");
    `);
        // Create articles table
        await queryRunner.query(`
      CREATE TABLE "articles" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "title" character varying NOT NULL,
        "content" text NOT NULL,
        "summary" text,
        "category" character varying,
        "status" character varying DEFAULT 'draft',
        "tags" text[],
        "viewCount" integer DEFAULT 0,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
      );
      CREATE INDEX "idx_title_articles" ON "articles" ("title");
      CREATE INDEX "idx_status_articles" ON "articles" ("status");
    `);
    }
    async down(queryRunner) {
        // Drop all tables in reverse order of creation
        await queryRunner.query(`DROP TABLE IF EXISTS "articles"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "subscriptions"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "stock_movements"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "stocks"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "personnel"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "attachments"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "invoices"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "tasks"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "projects"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "users"`);
    }
}
exports.InitialMigration1704067200000 = InitialMigration1704067200000;
