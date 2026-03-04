import { randomUUID } from 'crypto';

import { db } from '#src/db/core.js';
import { validateRequestBody } from '#src/framework/validation.js';
import type { Middleware } from '#src/types/koa.js';
import { TodoInputSchema } from '#src/types/todos.js';

export const getTodosHandler: Middleware = (ctx) => {
  const getTodos = db.prepare('SELECT id, value, createdAt FROM todos');
  const todos = getTodos.all() as Todo[];

  const id = randomUUID();

  ctx.body = {
    id,
    items: todos,
  };
};

export const postTodoHandler: Middleware = (ctx) => {
  const todoInput = validateRequestBody(ctx, TodoInputSchema);

  const id = randomUUID();

  const todo = { ...todoInput, id, createdAt: new Date().toISOString() };

  db.prepare(
    'INSERT INTO todos (id, value, createdAt) VALUES (@id, @value, @createdAt)',
  ).run({
    id: todo.id,
    value: todo.value,
    createdAt: todo.createdAt,
  });

  ctx.body = todo;
};

// ============================================================================
// Private
// ============================================================================

interface Todo {
  id: string;
  value: string;
}
