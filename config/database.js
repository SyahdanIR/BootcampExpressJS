import { Pool } from 'pg';

export const db = new Pool({
    user: 'postgres',
    host: 'localhost',
    password: 'syahdan789',
    port: 5433,
    database: 'personal-web',
    max: 5
})