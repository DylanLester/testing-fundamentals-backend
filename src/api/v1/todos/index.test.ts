import { router } from '../../index.js';

import { agentFromRouter } from '#src/testing/server.js';

const agent = agentFromRouter(router);

describe('GET /v1/todos', () => {
  it('provides no results on first load', async () => {
    const response = await agent.get('/v1/todos');
  });
});
