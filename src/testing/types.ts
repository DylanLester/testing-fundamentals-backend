import { Chance } from 'chance';
import * as z from 'zod/v4';

import type { TodoInput } from '#src/types/todos.js';

export type IdDescription = z.infer<typeof IdDescriptionSchema>;

export const IdDescriptionSchema = z.union([
  z.object({
    id: z.string(),
    description: z.union([
      z.string(),
      z.object({
        fontSize: z.number(),
        content: z.string(),
      }),
    ]),
  }),
  z.object({
    id: z.number(),
    summary: z.string(),
  }),
]);

export const chance = new Chance();

export const mockIdDescription = (): IdDescription => ({
  id: chance.guid({ version: 4 }),
  description: chance.sentence(),
});

export const mockTodoInput = (): TodoInput => ({
  id: chance.guid({ version: 4 }),
  value: chance.sentence(),
});
