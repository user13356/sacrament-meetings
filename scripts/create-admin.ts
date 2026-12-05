import { loadEnvConfig } from '@next/env';

loadEnvConfig(process.cwd());


import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

const sql = neon(process.env.DATABASE_URL!);

const AdminSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(8),
});

async function createAdmin() {
    const parsed = AdminSchema.safeParse({
        name: process.env.ADMIN_NAME,
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
    });

    if (!parsed.success) {
        throw new Error('Invalid administrator details in environment variables.');
    }

    const { name, email, password } = parsed.data;
    const normalizedEmail = email.trim().toLowerCase();

    const existing = await sql`
    SELECT id, role
    FROM users
    WHERE LOWER(email) = ${normalizedEmail}
    LIMIT 1
  `;

    if (existing.length > 0) {
        throw new Error(
            'An account with this email already exists. No changes were made.'
        );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await sql`
    INSERT INTO users (
      name,
      email,
      password_hash,
      role
    )
    VALUES (
      ${name},
      ${normalizedEmail},
      ${passwordHash},
      'admin'
    )
  `;

    console.log('Administrator account created successfully.');
    console.log('Email:', normalizedEmail);
}

createAdmin().catch((error) => {
    console.error('Administrator setup failed:', error.message);
    process.exitCode = 1;
});
