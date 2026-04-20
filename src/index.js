import { Elysia } from 'elysia';
import { db } from './db';

const app = new Elysia()
  .get('/', () => ({ status: 'ok', message: 'Vibe2 API is running' }))
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
