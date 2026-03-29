import { createMiddleware } from 'hono/factory';
import type { Session } from '@/types';
import { auth } from '../auth';

export const attachSession = createMiddleware(async (c, next) => {
  try {
    const session = await auth.api.getSession({
      headers: c.req.raw.headers,
    });

    c.set('session', session);
  } catch (error) {
    console.error('Error attaching session: ', error);
    c.set('session', null);
  } finally {
    await next();
  }
});

declare module 'hono' {
  interface ContextVariableMap {
    session: Session | null;
  }
}
