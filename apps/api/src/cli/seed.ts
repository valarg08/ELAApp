/**
 * Create (or reset) the default development accounts: a teacher, an admin, and a class with one
 * student in it so the student pages can be opened without building a roster by hand.
 *   node apps/api/dist/cli/seed.js
 * Refuses to run when NODE_ENV=production. Safe to run again: it resets the passwords, the student's
 * word code and the enrolment, and unlocks the accounts.
 */
import { createPrismaClient } from '@storyforge/db';
import { PasswordService } from '../auth/password.service.js';
import { loadEnvFile } from '../config/env.js';

const DEFAULT_TEACHER = {
  email: 'teacher@storyforge.test',
  password: 'storyforge-teacher',
  displayName: 'Demo Teacher',
  username: 'demo-teacher',
} as const;

const DEFAULT_ADMIN = {
  email: 'admin@storyforge.test',
  password: 'storyforge-admin',
  displayName: 'Demo Admin',
  username: 'demo-admin',
} as const;

/** The demo teacher's class. The code uses JOIN_CODE_ALPHABET, which leaves out I and O. */
const DEFAULT_CLASS = {
  name: 'Demo Class',
  gradeLevel: 8,
  joinCode: 'CLASS2',
} as const;

/** One student in that class: /join takes the class code, then the name, then this word code. */
const DEFAULT_STUDENT = {
  displayName: 'Demo Student',
  username: 'demo-student',
  // WORD_CODE_ALPHABET, which leaves out i, l and o.
  secret: 'panda7',
} as const;

loadEnvFile();
if (process.env.NODE_ENV === 'production') {
  console.error('✗ db:seed creates a known login and never runs in production.');
  process.exit(1);
}
const url = process.env.DATABASE_URL;
if (!url) {
  console.error('✗ DATABASE_URL is not set.');
  process.exit(1);
}

const db = createPrismaClient(url);
try {
  const passwords = new PasswordService();
  for (const [role, account] of [
    ['TEACHER', DEFAULT_TEACHER],
    ['ADMIN', DEFAULT_ADMIN],
  ] as const) {
    const passwordHash = await passwords.hash(account.password);
    const reset = { passwordHash, failedLogins: 0, lockedUntil: null, deletedAt: null };
    await db.user.upsert({
      where: { email: account.email },
      update: { ...reset, role },
      create: {
        role,
        email: account.email,
        displayName: account.displayName,
        username: account.username,
        ...reset,
      },
    });
    console.log(`✓ Default ${role.toLowerCase()} ready: ${account.email} (password in README).`);
  }

  const teacher = await db.user.findUniqueOrThrow({ where: { email: DEFAULT_TEACHER.email } });
  const klass = await db.class.upsert({
    where: { joinCode: DEFAULT_CLASS.joinCode },
    update: { teacherId: teacher.id, name: DEFAULT_CLASS.name, archivedAt: null },
    create: {
      teacherId: teacher.id,
      name: DEFAULT_CLASS.name,
      gradeLevel: DEFAULT_CLASS.gradeLevel,
      joinCode: DEFAULT_CLASS.joinCode,
      // Self-paced, like a new class made in the app: finishing a unit opens the next one.
      settings: { selfPaced: true },
    },
  });
  console.log(`✓ Default class ready: ${klass.name}, join code ${klass.joinCode}.`);

  const studentReset = {
    studentSecretHash: await passwords.hash(DEFAULT_STUDENT.secret),
    studentSecretKind: 'WORD',
    failedLogins: 0,
    lockedUntil: null,
    deletedAt: null,
  };
  const student = await db.user.upsert({
    where: { username: DEFAULT_STUDENT.username },
    update: { ...studentReset, role: 'STUDENT', displayName: DEFAULT_STUDENT.displayName },
    create: {
      role: 'STUDENT',
      displayName: DEFAULT_STUDENT.displayName,
      username: DEFAULT_STUDENT.username,
      ...studentReset,
    },
  });
  await db.enrollment.upsert({
    where: { classId_studentId: { classId: klass.id, studentId: student.id } },
    update: {},
    create: { classId: klass.id, studentId: student.id },
  });
  console.log(
    `✓ Default student ready: ${student.displayName} in ${klass.name} (word code in README).`,
  );
} finally {
  await db.$disconnect();
}
