import { createSubjectsSchema } from '@repo/lib';
import { Hono } from 'hono';
import { createSubjectsSpecs, getSubjectsSpecs } from '@/docs/subjects-docs';
import { checkPermission } from '@/lib/middlewares/permissions';
import { createSuccessResponse } from '@/lib/utils/response';
import { validator } from '@/lib/utils/validator';
import { createSubjects, getSubjects } from '@/services/subjects';

const app = new Hono().basePath('/:class-id');

app.post(
  'subjects',
  checkPermission({
    permission: {
      subjects: ['create'],
    },
  }),
  createSubjectsSpecs,
  validator('json', createSubjectsSchema),
  async (c) => {
    const classId = c.req.param('class-id');
    const input = c.req.valid('json');

    const subjects = await createSubjects(classId, input);

    const res = createSuccessResponse(subjects, 'Subjects created successfully');
    return c.json(res, 201);
  },
);

app.get(
  'subjects',
  checkPermission({
    permission: {
      subjects: ['read'],
    },
  }),
  getSubjectsSpecs,
  async (c) => {
    const subjects = await getSubjects(c.req.param('class-id'));
    return c.json(createSuccessResponse(subjects, 'Subjects fetched successfully'), 200);
  },
);

export default app;
