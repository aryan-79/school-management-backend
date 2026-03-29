import { Hono } from 'hono';
import classRoutes from './class';
import classesRoutes from './classes';

const app = new Hono().basePath('/api/classes');

app.route('/', classesRoutes);
app.route('/', classRoutes);

export default app;
