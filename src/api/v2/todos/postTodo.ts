import { logger } from '#src/framework/logging.js';
import { metricsClient } from '#src/framework/metrics.js';
import { validateRequestBody } from '#src/framework/validation.js';
import * as storage from '#src/storage/todos.js';
import type { Middleware } from '#src/types/koa.js';
import { TodoInputSchema } from '#src/types/todos.js';

export const postTodoHandler: Middleware = async (ctx) => {
  const todoInput = validateRequestBody(ctx, TodoInputSchema);

  const todo = await storage.createTodo(todoInput);

  // no PII in these todos
  logger.debug({ todo }, 'created todo');

  metricsClient.increment('todo.creations');

  ctx.body = todo;
};
