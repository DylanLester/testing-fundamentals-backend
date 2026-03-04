import { logger } from '#src/framework/logging.js';
import { metricsClient } from '#src/framework/metrics.js';
import * as storage from '#src/storage/todos.js';
import type { Middleware } from '#src/types/koa.js';

export const getTodosHandler: Middleware = async (ctx) => {
  const todos = await storage.readTodos();

  // no PII in these todos
  logger.debug({ todos }, 'read todos');

  metricsClient.increment('todo.reads', todos.length);

  ctx.body = todos;
};
