import { Hono } from 'hono';
import teacherRoutes from './teacher';
import teachersRoutes from './teachers';

const app = new Hono().basePath('/api/teachers');

app.route('/', teachersRoutes);
app.route('/', teacherRoutes);

export default app;
