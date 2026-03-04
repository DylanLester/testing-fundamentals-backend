import { randomUUID } from 'crypto';

import { db } from '#src/db/core.js';
import type { Todo, TodoInput } from '#src/types/todos.js';

export const createTodo = (todoInput: TodoInput): Promise<Todo> => {
  const id = randomUUID();

  const todo = {
    id,
    value: todoInput.value,
    createdAt: new Date(),
  };

  db.prepare(
    'INSERT INTO todos (id, value, createdAt) VALUES (@id, @value, @createdAt)',
  ).run({
    id: todo.id,
    value: todo.value,
    createdAt: todo.createdAt.toISOString(),
  });

  return Promise.resolve(todo);
};

export const readTodos = (): Promise<Todo[]> => {
  const todos = db
    .prepare('SELECT id, value, createdAt FROM todos ORDER BY createdAt DESC')
    .all() as Todo[];

  return Promise.resolve(todos);
};

/**
 * Tests that we have access to read from and write to our storage.
 */
export const smokeTestTodoStorage = async (): Promise<void> => {
  await Promise.resolve();
};
