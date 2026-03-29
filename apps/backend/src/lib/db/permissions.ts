import { createAccessControl } from 'better-auth/plugins/access';
import { adminAc, defaultStatements, userAc } from 'better-auth/plugins/admin/access';

const statement = {
  ...defaultStatements,
  grades: ['create', 'read', 'update', 'delete'],
  students: ['create', 'read', 'update', 'delete'],
  classes: ['create', 'read', 'update', 'delete'],
  subjects: ['create', 'read', 'update', 'delete'],
  teachers: ['create', 'read', 'update', 'delete'],
  experiences: ['create', 'read', 'update', 'delete'],
} as const;

export const ac = createAccessControl(statement);

export const student = ac.newRole({
  grades: ['read'],
  students: ['create', 'read', 'update'],
  classes: ['read'],
  subjects: ['read'],
  teachers: ['read'],
  experiences: ['read'],
  ...userAc.statements,
});

export const teacher = ac.newRole({
  grades: ['create', 'read', 'update', 'delete'],
  students: ['read', 'update'],
  classes: ['create', 'read', 'update', 'delete'],
  subjects: ['create', 'read', 'update', 'delete'],
  teachers: ['read', 'update'],
  experiences: ['create', 'read', 'update', 'delete'],
  ...userAc.statements,
});

export const admin = ac.newRole({
  grades: ['create', 'read', 'update', 'delete'],
  students: ['create', 'read', 'update', 'delete'],
  classes: ['create', 'read', 'update', 'delete'],
  subjects: ['create', 'read', 'update', 'delete'],
  teachers: ['create', 'read', 'update', 'delete'],
  experiences: ['create', 'read', 'update', 'delete'],
  ...adminAc.statements,
});
