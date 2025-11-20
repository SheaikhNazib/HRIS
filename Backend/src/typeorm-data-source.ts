import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { dataSourceOptions } from './data-source';

const AppDataSource = new DataSource(dataSourceOptions as any);

export default AppDataSource;
export { AppDataSource };
