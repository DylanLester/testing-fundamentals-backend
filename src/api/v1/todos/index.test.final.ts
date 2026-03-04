import { router } from '../../index.js';

import { db } from '#src/db/core.js';
import { agentFromRouter } from '#src/testing/server.js';
import { mockTodoInput } from '#src/testing/types.js';

jest.mock('#src/db/core.js');
jest.mock('crypto', () => ({
  randomUUID: () => '8ae2eaaa-ad2a-462c-be57-a4ae0240442f',
}));

const agent = agentFromRouter(router);

describe('GET /v1/todos', () => {
  it('provides no results on first load', async () => {
    // @ts-expect-error We're using Jest to stub this
    db.prepare.mockReturnValue({
      all: () => [
        {
          id: '123',
          value: 'Test todo',
          createdAt: '2026-03-04T22:50:59.337Z',
        },
      ],
    });

    const response = await agent.get('/v1/todos');

    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual({
      id: '8ae2eaaa-ad2a-462c-be57-a4ae0240442f',
      items: [
        {
          id: '123',
          value: 'Test todo',
          createdAt: '2026-03-04T22:50:59.337Z',
        },
      ],
    });
  });
});

describe('POST /v1/todos', () => {
  it('200s and allocates an ID on valid input', async () => {
    const todoInput = mockTodoInput();

    const response = await agent.post('/v1/todos').send(todoInput);

    expect(response.status).toBe(200);
    expect(response.text).toMatchInlineSnapshot(
      `"{"hirer":{"id":"41a25c04-228b-40ce-a8d4-41f72d3d3cd8"},"id":"8d0a356f-6e9f-4565-9d49-e5b2317055d2"}"`,
    );
    expect(response.body).toStrictEqual({
      ...todoInput,
      id: expect.any(String),
    });
  });

  it('422s on invalid input', async () => {
    const todoInput = {};

    const response = await agent.post('/v1/todos').send(todoInput);

    expect(response.status).toBe(422);
    expect(response.text).toMatchInlineSnapshot(
      `"{"message":"Input validation failed","invalidFields":{"/hirer":"Invalid input: expected object, received undefined"}}"`,
    );
  });
});
