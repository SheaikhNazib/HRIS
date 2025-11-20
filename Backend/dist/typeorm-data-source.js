"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const data_source_1 = require("./data-source");
const AppDataSource = new typeorm_1.DataSource(data_source_1.dataSourceOptions);
exports.AppDataSource = AppDataSource;
exports.default = AppDataSource;
