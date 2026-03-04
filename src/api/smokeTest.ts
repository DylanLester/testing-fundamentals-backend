import { smokeTestTodoStorage } from '#src/storage/todos.js';
import type { Middleware } from '#src/types/koa.js';

/**
 * Tests connectivity to ensure appropriate access and network configuration.
 */
export const smokeTestHandler: Middleware = async (ctx) => {
  await Promise.all([smokeTestTodoStorage()]);

  ctx.body = 'Smoke test passed';
};
