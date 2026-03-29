import { serve } from '@hono/node-server';
import { Scalar } from '@scalar/hono-api-reference';
import { APIError } from 'better-auth';
import { DrizzleQueryError } from 'drizzle-orm';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { HTTPException } from 'hono/http-exception';
import type { ContentfulStatusCode } from 'hono/utils/http-status';
import { openAPIRouteHandler } from 'hono-openapi';
import { ZodError } from 'zod';
import { attachSession } from '@/lib/middlewares/session';
import { env } from '@/lib/utils/env';
import { createErrorResopnse } from '@/lib/utils/response';
import adminRoutes from '@/routes/admin';
import authRoutes from '@/routes/auth';
import classesRoutes from '@/routes/classes';
import studentRoutes from '@/routes/students';
import teachersRoutes from '@/routes/teachers';
import transactionRoutes from '@/routes/transactions';
import uploadRoutes from '@/routes/uploads';

const app = new Hono();

app.use(
  cors({
    origin: '*',
  }),
);
app.use(attachSession);

app.onError(async (err, c) => {
  console.error('error: ', err);

  if (err instanceof ZodError) {
    const issues = err.issues;
    const firstIssue = issues.at(0);

    const errorMessage = firstIssue
      ? `Error in '${String(firstIssue.path?.at(-1))}': ${firstIssue.message}`
      : 'The provided input data is invalid.';

    return c.json(
      {
        success: false,
        message: errorMessage,
      },
      400,
    );
  }

  if (err instanceof DrizzleQueryError) {
    //INFO: DrizzleQueryError: 23505 is the code for duplicate key in postgres (neon postgres in current implementation)
    if (err.cause && 'detail' in err.cause && 'code' in err.cause && err.cause.code === '23505') {
      console.error('Drizzle error \n', err.cause.detail);
      console.error('Error code: ', err.cause.code);
      const errMessage = err.cause.detail;
      return c.json(
        {
          success: false,
          message: errMessage,
        },
        409,
      );
    }
  }

  if (err instanceof HTTPException) {
    const res = createErrorResopnse(err);
    return c.json(res, err.status);
  }

  if (err instanceof APIError) {
    return c.json(
      {
        success: false,
        message: err.body?.message,
      },
      err.statusCode as ContentfulStatusCode,
    );
  }

  return c.json(
    {
      success: false,
      message: 'Internal Server Error',
    },
    500,
  );
});

app.route('/', adminRoutes);
app.route('/', uploadRoutes);
app.route('/', classesRoutes);
app.route('/', studentRoutes);
app.route('/', teachersRoutes);
app.route('/', transactionRoutes);

app.route('/', authRoutes);

app.get(
  '/docs',
  openAPIRouteHandler(app, {
    documentation: {
      info: {
        title: 'School Management',
        version: '1.0.0',
        description: 'API for school management application',
      },
    },
  }),
);

app.get(
  '/',
  Scalar({
    pageTitle: 'School management API docs',
    sources: [
      { title: 'API documentation', url: '/docs' },
      { title: 'Auth documentation', url: '/api/auth/docs' },
    ],
  }),
);

const server = serve(
  {
    fetch: app.fetch,
    port: env.PORT,
  },
  ({ port }) => {
    console.log(`Server running in ${port}`);
  },
);

process.on('SIGINT', () => {
  server.close();
  process.exit(0);
});
process.on('SIGTERM', () => {
  server.close((err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    process.exit(0);
  });
});
