"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const typeorm_data_source_1 = require("./typeorm-data-source");
const employee_entity_1 = require("./entities/employee.entity");
const department_entity_1 = require("./entities/department.entity");
const designation_entity_1 = require("./entities/designation.entity");
const shift_entity_1 = require("./entities/shift.entity");
async function seed() {
    await typeorm_data_source_1.AppDataSource.initialize();
    const emRepo = typeorm_data_source_1.AppDataSource.getRepository(employee_entity_1.Employee);
    const depRepo = typeorm_data_source_1.AppDataSource.getRepository(department_entity_1.Department);
    const desRepo = typeorm_data_source_1.AppDataSource.getRepository(designation_entity_1.Designation);
    const shiftRepo = typeorm_data_source_1.AppDataSource.getRepository(shift_entity_1.Shift);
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
    await typeorm_data_source_1.AppDataSource.destroy();
}
seed().catch((err) => {
    console.error(err);
    process.exit(1);
});
