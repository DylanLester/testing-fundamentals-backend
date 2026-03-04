import * as z from 'zod/v4';

export interface Todo {
  id: string;
  value: string;
  createdAt: Date;
}

export type TodoInput = z.infer<typeof TodoInputSchema>;

export const TodoInputSchema = z.object({
  value: z.string(),
});
