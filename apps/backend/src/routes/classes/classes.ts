import { createClassSchema } from '@repo/lib';
import { Hono } from 'hono';
import { createClassResponseSpecs, getClassesResponseSpecs } from '@/docs/classes-docs';
import { checkPermission } from '@/lib/middlewares/permissions';
import { createSuccessResponse } from '@/lib/utils/response';
import { validator } from '@/lib/utils/validator';
import { createClass } from '@/services/classes';
import { getClasses } from '@/services/classes/queries';

const app = new Hono();

app.post(
  '/',
  createClassResponseSpecs,
  checkPermission({
    permission: {
      classes: ['create'],
    },
  }),
  validator('json', createClassSchema),
  async (c) => {
    const input = c.req.valid('json');
    const result = await createClass(input);
    const response = createSuccessResponse(result, 'Class created successfully');

    return c.json(response, 201);
  },
);

app.get(
  '/',
  getClassesResponseSpecs,
  checkPermission({
    permission: {
      classes: ['read'],
    },
  }),
  async (c) => {
    const classes = await getClasses();
    const res = createSuccessResponse(classes, 'Classes fetched succesfully');
    return c.json(res, 200);
  },
);

export default app;
