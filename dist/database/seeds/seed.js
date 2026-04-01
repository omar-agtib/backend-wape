"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
// src/database/seeds/seed.ts
const typeorm_1 = require("typeorm");
const bcrypt = __importStar(require("bcryptjs"));
const user_entity_1 = require("../../entities/user.entity");
const project_entity_1 = require("../../entities/project.entity");
const task_entity_1 = require("../../entities/task.entity");
const database_config_1 = require("../../config/database.config");
async function seed() {
    const connection = await (0, typeorm_1.createConnection)((0, database_config_1.getDatabaseConfig)());
    try {
        console.log('🌱 Starting database seeding...');
        // Create admin user
        const adminUser = new user_entity_1.User();
        adminUser.firstName = 'Admin';
        adminUser.lastName = 'User';
        adminUser.email = 'admin@example.com';
        adminUser.password = await bcrypt.hash('AdminPassword123', 10);
        adminUser.role = user_entity_1.UserRole.ADMIN;
        adminUser.status = 'active';
        const savedAdmin = await connection.manager.save(adminUser);
        console.log('✓ Admin user created');
        // Create regular users
        const users = [];
        for (let i = 1; i <= 5; i++) {
            const user = new user_entity_1.User();
            user.firstName = `User`;
            user.lastName = `${i}`;
            user.email = `user${i}@example.com`;
            user.password = await bcrypt.hash('TestPassword123', 10);
            user.role = i === 1 ? user_entity_1.UserRole.MANAGER : user_entity_1.UserRole.EMPLOYEE;
            user.status = 'active';
            users.push(await connection.manager.save(user));
        }
        console.log(`✓ ${users.length} regular users created`);
        // Create projects
        const projects = [];
        const projectNames = [
            'Website Redesign',
            'Mobile App',
            'Data Migration',
            'System Upgrade',
            'API Development',
        ];
        for (let i = 0; i < projectNames.length; i++) {
            const project = new project_entity_1.Project();
            project.name = projectNames[i];
            project.description = `${projectNames[i]} project description`;
            project.status = project_entity_1.ProjectStatus.IN_PROGRESS;
            project.startDate = new Date('2024-01-01');
            project.endDate = new Date('2024-12-31');
            project.budget = 50000 + i * 10000;
            project.progress = Math.floor(Math.random() * 100);
            project.createdBy = savedAdmin;
            project.createdById = savedAdmin.id;
            projects.push(await connection.manager.save(project));
        }
        console.log(`✓ ${projects.length} projects created`);
        // Create tasks
        const taskTitles = [
            'Design mockups',
            'Frontend development',
            'Backend API',
            'Database setup',
            'Testing',
            'Deployment',
        ];
        let taskCount = 0;
        for (const project of projects) {
            for (let i = 0; i < 4; i++) {
                const task = new task_entity_1.Task();
                task.title = taskTitles[i % taskTitles.length];
                task.description = `Task for ${project.name}`;
                task.status = [
                    task_entity_1.TaskStatus.TODO,
                    task_entity_1.TaskStatus.IN_PROGRESS,
                    task_entity_1.TaskStatus.IN_REVIEW,
                    task_entity_1.TaskStatus.COMPLETED,
                ][Math.floor(Math.random() * 4)];
                task.priority = [
                    task_entity_1.TaskPriority.LOW,
                    task_entity_1.TaskPriority.MEDIUM,
                    task_entity_1.TaskPriority.HIGH,
                    task_entity_1.TaskPriority.CRITICAL,
                ][Math.floor(Math.random() * 4)];
                task.dueDate = new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000);
                task.startDate = new Date(Date.now() - Math.random() * 10 * 24 * 60 * 60 * 1000);
                task.progress = Math.floor(Math.random() * 100);
                task.estimatedHours = 8 + Math.floor(Math.random() * 40);
                task.actualHours = Math.floor(Math.random() * 50);
                task.project = project;
                task.projectId = project.id;
                task.assignedTo = users[Math.floor(Math.random() * users.length)];
                task.assignedToId = task.assignedTo.id;
                task.tags = ['development', 'important'];
                await connection.manager.save(task);
                taskCount++;
            }
        }
        console.log(`✓ ${taskCount} tasks created`);
        console.log('✅ Database seeding completed successfully!');
        console.log('\nTest Credentials:');
        console.log('  Email: admin@example.com');
        console.log('  Password: AdminPassword123');
        console.log('\n  Email: user1@example.com');
        console.log('  Password: TestPassword123');
    }
    catch (error) {
        console.error('❌ Seeding failed:', error);
    }
    finally {
        await connection.close();
    }
}
seed();
