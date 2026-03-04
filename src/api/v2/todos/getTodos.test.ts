import { router } from '../../index.js';

import { agentFromRouter } from '#src/testing/server.js';

const agent = agentFromRouter(router);

describe('GET /v2/todos', () => {
  it.skip('provides no results on first load', async () => {
    const response = await agent.get('/v2/todos');

    expect(response.status).toBe(200);
    // expect(response.text).toBe('[]');
    // expect(response.body).toStrictEqual([]);
  });
});
