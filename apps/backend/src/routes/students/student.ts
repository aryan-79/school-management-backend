import { Hono } from 'hono';

const app = new Hono().basePath('/:student-id');

export default app;
