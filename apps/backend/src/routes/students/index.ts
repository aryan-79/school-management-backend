import { Hono } from 'hono';
import studentRoutes from './student';
import studentsRoutes from './students';

const app = new Hono().basePath('/api/students');

app.route('/', studentsRoutes);
app.route('/', studentRoutes);

export default app;
