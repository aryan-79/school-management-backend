import { getTeachers as getTeachersSchema, teacherProfileUpdateSchema, teacherRegisterSchema } from '@repo/lib';
import { Hono } from 'hono';
import {
  getTeacherDetailsSpecs,
  paginatedTeachersSpecs,
  teacherProfileUpdateSpecs,
  teacherRegisterSpecs,
} from '@/docs/teachers-docs';
import { checkPermission } from '@/lib/middlewares/permissions';
import { createPaginatedSuccessResponse, createSuccessResponse } from '@/lib/utils/response';
import { validator } from '@/lib/utils/validator';
import { getTeacher, getTeachers, registerTeacher, updateTeacherDetails } from '@/services/teachers';

const app = new Hono();

app.post(
  '/',
  teacherRegisterSpecs,
  checkPermission({
    permission: {
      user: ['list', 'impersonate'], //NOTE: only admin has these permissions
      teachers: ['create'],
    },
  }),
  validator('json', teacherRegisterSchema),
  async (c) => {
    const input = c.req.valid('json');
    const user = await registerTeacher(input);
    const res = createSuccessResponse(user, 'Teacher registered succesfully');
    return c.json(res, 201);
  },
);

app.get(
  '/',
  paginatedTeachersSpecs,
  checkPermission({
    permissions: {
      user: ['list', 'impersonate'],
      teachers: ['read'],
    },
  }),
  validator('query', getTeachersSchema),
  async (c) => {
    const query = c.req.valid('query');
    const { teachers, total } = await getTeachers(query);

    const paginatedResult = createPaginatedSuccessResponse(teachers, 'Teachers fetched succesfully', 'teachers', {
      page: query.page,
      limit: query.limit,
      total,
    });

    return c.json(paginatedResult, 200);
  },
);

app.get(
  '/:id',
  getTeacherDetailsSpecs,
  checkPermission({
    permission: {
      user: ['list', 'impersonate'],
      teachers: ['read'],
    },
  }),
  async (c) => {
    const id = c.req.param('id');
    const teacher = await getTeacher(id);
    const res = createSuccessResponse(teacher, 'Teacher details fetched successfully');
    return c.json(res, 200);
  },
);

app.patch(
  '/:id',
  teacherProfileUpdateSpecs,
  checkPermission({
    permission: {
      user: ['list', 'impersonate'],
      teachers: ['update'],
    },
  }),
  validator('json', teacherProfileUpdateSchema),
  async (c) => {
    const updates = c.req.valid('json');
    const id = c.req.param('id');
    const session = c.get('session');
    const updated = await updateTeacherDetails(id, updates, session);
    const res = createSuccessResponse({ updated }, 'Teacher profile updated');

    return c.json(res, 200);
  },
);

export default app;
