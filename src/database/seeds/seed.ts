// src/database/seeds/seed.ts
import { createConnection } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User, UserRole } from '../../entities/user.entity';
import { Project, ProjectStatus } from '../../entities/project.entity';
import { Task, TaskStatus, TaskPriority } from '../../entities/task.entity';
import { getDatabaseConfig } from '../../config/database.config';

async function seed() {
  const connection = await createConnection(getDatabaseConfig());

  try {
    console.log('🌱 Starting database seeding...');

    // Create admin user
    const adminUser = new User();
    adminUser.firstName = 'Admin';
    adminUser.lastName = 'User';
    adminUser.email = 'admin@example.com';
    adminUser.password = await bcrypt.hash('AdminPassword123', 10);
    adminUser.role = UserRole.ADMIN;
    adminUser.status = 'active';

    const savedAdmin = await connection.manager.save(adminUser);
    console.log('✓ Admin user created');

    // Create regular users
    const users = [];
    for (let i = 1; i <= 5; i++) {
      const user = new User();
      user.firstName = `User`;
      user.lastName = `${i}`;
      user.email = `user${i}@example.com`;
      user.password = await bcrypt.hash('TestPassword123', 10);
      user.role = i === 1 ? UserRole.MANAGER : UserRole.EMPLOYEE;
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
      const project = new Project();
      project.name = projectNames[i];
      project.description = `${projectNames[i]} project description`;
      project.status = ProjectStatus.IN_PROGRESS;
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
        const task = new Task();
        task.title = taskTitles[i % taskTitles.length];
        task.description = `Task for ${project.name}`;
        task.status = [
          TaskStatus.TODO,
          TaskStatus.IN_PROGRESS,
          TaskStatus.IN_REVIEW,
          TaskStatus.COMPLETED,
        ][Math.floor(Math.random() * 4)];
        task.priority = [
          TaskPriority.LOW,
          TaskPriority.MEDIUM,
          TaskPriority.HIGH,
          TaskPriority.CRITICAL,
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
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    await connection.close();
  }
}

seed();
