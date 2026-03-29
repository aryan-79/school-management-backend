import { sql } from 'drizzle-orm';
import db from '../db';

export async function generateRollNumber(admissionYear: string, cls: string, section: string) {
  const year = admissionYear.slice(-2).padStart(2, '0');
  const sequenceName = `${year}-${cls}${section}`.toLowerCase().replace(/[^a-z0-9]/g, '-');
  await db.execute(
    sql.raw(`
    CREATE SEQUENCE IF NOT EXISTS ${sequenceName} START WITH 1
  `),
  );

  const result = await db.execute(
    sql.raw(`
    SELECT nextval('${sequenceName}') as seq
  `),
  );

  console.log('seq result: ', result);

  const sequenceNumber = result.rows[0].seq as number;

  const rollNumber = `${year}-${cls}${section}-${sequenceNumber.toString().padStart(3, '0')}`;
  return rollNumber;
}
