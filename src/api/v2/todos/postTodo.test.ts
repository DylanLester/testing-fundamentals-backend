import { router } from '../../index.js';

import { agentFromRouter } from '#src/testing/server.js';
import { mockTodoInput } from '#src/testing/types.js';

const agent = agentFromRouter(router);
describe('POST /v2/todos', () => {
  it('200s and allocates an ID on valid input', async () => {
    const todoInput = mockTodoInput();

    const response = await agent.post('/v2/todos').send(todoInput);

    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual({
      ...todoInput,
      id: expect.any(String),
      createdAt: expect.any(String),
    });
  });

  it('422s on invalid input', async () => {
    const todoInput = {};

    const response = await agent.post('/v2/todos').send(todoInput);

    expect(response.status).toBe(422);
    expect(response.text).toMatchInlineSnapshot(
      `"{"message":"Input validation failed","invalidFields":{"/value":"Invalid input: expected string, received undefined"}}"`,
    );
  });
});
