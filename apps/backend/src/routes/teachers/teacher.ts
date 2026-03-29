import { Hono } from 'hono';

const app = new Hono().basePath('/:teacher-id');

export default app;
