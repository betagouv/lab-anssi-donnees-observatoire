import type { Knex } from 'knex';
import { SCHEMAS, TABLES } from '../schemas.js';

const nomTable = TABLES.MSS.SERVICES;
const nomColonne = 'supprime';

export const up = (knex: Knex) =>
  knex.schema.withSchema(SCHEMAS.MSS).alterTable(nomTable, (table) => {
    table.boolean(nomColonne).notNullable().defaultTo(false);
  });

export const down = (knex: Knex) =>
  knex.schema.withSchema(SCHEMAS.MSS).alterTable(nomTable, (table) => {
    table.dropColumn(nomColonne);
  });
