import type { Knex } from 'knex';
import { SCHEMAS, TABLES } from '../schemas.js';

const nomTable = TABLES.MAC.DIAGNOSTICS;

export const up = (knex: Knex) =>
  knex.schema.withSchema(SCHEMAS.MAC).createTable(nomTable, (table) => {
    table.integer('nombre_de_diags').notNullable();
    table.date('date_donnee').notNullable();
  });

export const down = (knex: Knex) =>
  knex.schema.withSchema(SCHEMAS.MAC).dropTable(nomTable);
