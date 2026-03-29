import { Hono } from 'hono';
import withIdRoutes from './admin';
import adminRoutes from './admins';

const app = new Hono().basePath('/api/admins');

app.route('/', adminRoutes);
app.route('/', withIdRoutes);

export default app;
