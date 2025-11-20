import 'reflect-metadata';
import { AppDataSource } from './typeorm-data-source';
import { Employee } from './entities/employee.entity';
import { Department } from './entities/department.entity';
import { Designation } from './entities/designation.entity';
import { Shift } from './entities/shift.entity';

async function seed() {
  await AppDataSource.initialize();

  const emRepo = AppDataSource.getRepository(Employee);
  const depRepo = AppDataSource.getRepository(Department);
  const desRepo = AppDataSource.getRepository(Designation);
  const shiftRepo = AppDataSource.getRepository(Shift);

  const d1 = depRepo.create({ name: 'Engineering', code: 'ENG' });
  await depRepo.save(d1);

  const des1 = desRepo.create({ name: 'Developer', description: 'Software Developer' });
  await desRepo.save(des1);

  const s1 = shiftRepo.create({ name: 'Morning', start_time: '09:00', end_time: '17:00', break_minutes: 60 });
  await shiftRepo.save(s1);

  const e1 = emRepo.create({
    employee_code: 'E001',
    first_name: 'Alice',
    last_name: 'Smith',
    email: 'alice@example.com',
    joining_date: '2025-01-15',
    status: 'active'
  });
  await emRepo.save(e1);

  console.log('Seed complete');
  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
