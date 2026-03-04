import { Chance } from 'chance';

import { db } from './core.js';

import type { Todo } from '#src/types/todos.js';

export const chance = new Chance();

db.prepare(
  'CREATE TABLE IF NOT EXISTS todos (id TEXT PRIMARY KEY, value TEXT, createdAt Datetime)',
).run();

const createTodo = (value: string) => {
  const id = chance.guid({ version: 4 });

  const todo: Todo = {
    id,
    value,
    createdAt: chance.date(),
  };

  return todo;
};

[
  'His palms are sweaty, knees weak, arms are heavy',
  "There's vomit on his sweater already, mom's spaghetti",
  "He's nervous, but on the surface, he looks calm and ready",
  'To drop bombs, but he keeps on forgetting',
  'What he wrote down, the whole crowd goes so loud',
  "He opens his mouth, but the words won't come out",
  "He's chokin', how? Everybody's jokin' now",
  "The clock's run out, time's up, over, blaow",
  'Snap back to reality, ope, there goes gravity',
  "Ope, there goes Rabbit, he choked, he's so mad",
].forEach((line) => {
  const todo = createTodo(line);

  db.prepare(
    'INSERT INTO todos (id, value, createdAt) VALUES (@id, @value, @createdAt)',
  ).run({
    id: todo.id,
    value: todo.value,
    createdAt: todo.createdAt.toISOString(),
  });
});
