// scripts/seed-database.ts
import { AppDataSource } from '../src/database';
import { User, UserRole } from '../src/entities/user.entity';
import { Project, ProjectStatus } from '../src/entities/project.entity';
import { Task, TaskStatus, TaskPriority } from '../src/entities/task.entity';
import { v4 as uuid } from 'uuid';
import * as bcrypt from 'bcryptjs';

async function seedDatabase() {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    console.log('Seeding database...');

    // Create users
    const userRepository = AppDataSource.getRepository(User);

    const admin = userRepository.create({
      id: uuid(),
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@example.com',
      password: await bcrypt.hash('Admin123!', 10),
      role: UserRole.ADMIN,
      phone: '+1234567890',
      status: 'active',
    });

    const manager = userRepository.create({
      id: uuid(),
      firstName: 'Manager',
      lastName: 'User',
      email: 'manager@example.com',
      password: await bcrypt.hash('Manager123!', 10),
      role: UserRole.MANAGER,
      phone: '+1234567891',
      status: 'active',
    });

    const employee = userRepository.create({
      id: uuid(),
      firstName: 'Employee',
      lastName: 'User',
      email: 'employee@example.com',
      password: await bcrypt.hash('Employee123!', 10),
      role: UserRole.EMPLOYEE,
      phone: '+1234567892',
      status: 'active',
    });

    const savedAdmin = await userRepository.save(admin);
    const savedManager = await userRepository.save(manager);
    const savedEmployee = await userRepository.save(employee);

    console.log('✓ Users created');

    // Create projects
    const projectRepository = AppDataSource.getRepository(Project);

    const project1 = projectRepository.create({
      id: uuid(),
      name: 'Q1 Marketing Campaign',
      description: 'Launch new marketing campaign for Q1',
      status: ProjectStatus.IN_PROGRESS,
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-03-15'),
      budget: 50000,
      location: 'New York',
      progress: 50,
      tags: ['marketing', 'campaign'],
      createdById: savedManager.id,
      assignedToId: savedManager.id,
    });

    const project2 = projectRepository.create({
      id: uuid(),
      name: 'Website Redesign',
      description: 'Complete redesign of company website',
      status: ProjectStatus.PLANNING,
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-04-30'),
      budget: 30000,
      location: 'Remote',
      progress: 0,
      tags: ['web', 'design'],
      createdById: savedAdmin.id,
      assignedToId: savedEmployee.id,
    });

    const savedProject1 = await projectRepository.save(project1);
    const savedProject2 = await projectRepository.save(project2);

    console.log('✓ Projects created');

    // Create tasks
    const taskRepository = AppDataSource.getRepository(Task);

    const task1 = taskRepository.create({
      id: uuid(),
      title: 'Create marketing materials',
      description: 'Design brochures and promotional materials',
      status: TaskStatus.IN_PROGRESS,
      priority: TaskPriority.HIGH,
      dueDate: new Date('2024-02-15'),
      startDate: new Date('2024-02-01'),
      progress: 60,
      estimatedHours: 40,
      actualHours: 24,
      tags: ['design', 'marketing'],
      projectId: savedProject1.id,
      assignedToId: savedEmployee.id,
    });

    const task2 = taskRepository.create({
      id: uuid(),
      title: 'Setup development environment',
      description: 'Configure all necessary tools and dependencies',
      status: TaskStatus.TODO,
      priority: TaskPriority.CRITICAL,
      dueDate: new Date('2024-02-10'),
      progress: 0,
      estimatedHours: 8,
      tags: ['development', 'setup'],
      projectId: savedProject2.id,
      assignedToId: savedEmployee.id,
    });

    const task3 = taskRepository.create({
      id: uuid(),
      title: 'Create wireframes',
      description: 'Design wireframes for new website layout',
      status: TaskStatus.IN_PROGRESS,
      priority: TaskPriority.HIGH,
      dueDate: new Date('2024-02-28'),
      startDate: new Date('2024-02-01'),
      progress: 75,
      estimatedHours: 32,
      actualHours: 24,
      tags: ['design', 'wireframes'],
      projectId: savedProject2.id,
      assignedToId: savedEmployee.id,
    });

    await taskRepository.save([task1, task2, task3]);

    console.log('✓ Tasks created');

    console.log('\n✓ Database seeded successfully!');
    console.log('\nDefault Users:');
    console.log('  Admin: admin@example.com / Admin123!');
    console.log('  Manager: manager@example.com / Manager123!');
    console.log('  Employee: employee@example.com / Employee123!');

    await AppDataSource.destroy();
  } catch (error) {
    console.error('Error seeding database:', error);
    await AppDataSource.destroy();
    process.exit(1);
  }
}

seedDatabase();
