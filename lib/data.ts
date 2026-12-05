import 'server-only';

import { neon } from '@neondatabase/serverless';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
    throw new Error('DATABASE_URL is missing.');
}

const sql = neon(databaseUrl);

export type User = {
    id: number;
    name: string;
    email: string;
    passwordHash: string;
    role: 'admin' | 'member';
};

// GET USER BY EMAIL
export async function getUserByEmail(
    email: string
): Promise<User | null> {
    const rows = await sql`
    SELECT
      id,
      name,
      email,
      password_hash AS "passwordHash",
      role
    FROM users
    WHERE LOWER(email) = LOWER(${email})
    LIMIT 1
  `;

    if (rows.length === 0) {
        return null;
    }

    return rows[0] as unknown as User;
}

// GET USER BY ID
export async function getUserById(
    id: number
): Promise<User | null> {
    const rows = await sql`
    SELECT
      id,
      name,
      email,
      password_hash AS "passwordHash",
      role
    FROM users
    WHERE id = ${id}
    LIMIT 1
  `;

    if (rows.length === 0) {
        return null;
    }

    return rows[0] as unknown as User;
}
