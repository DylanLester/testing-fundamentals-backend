import app from './app.js';

import { agentFromApp } from '#src/testing/server.js';

const agent = agentFromApp(app);

describe('app', () => {
  it('exports callback for skuba start', () => {
    expect(app).toHaveProperty('callback');
  });

  it('has a happy health check', async () => {
    const response = await agent.get('/health');

    expect(response.status).toBe(200);
    expect(response.text).toBe('');
    expect(response.body).toStrictEqual({});
  });

  it('has a reachable smoke test', async () => {
    const response = await agent.options('/smoke');

    expect(response.status).toBe(200);
    expect(response.text).toBe('');
    expect(response.headers).toHaveProperty('allow', 'HEAD, GET');
  });

  it('has a reachable nested route', async () => {
    const response = await agent.options('/v1/todos');

    // Why don't we test the content here?
    expect(response.status).toBe(200);
    expect(response.headers).toHaveProperty('allow');
    expect(response.headers.allow).toMatch(/POST/);
  });

  it('handles an unknown route', async () => {
    const response = await agent.options('/admin.php');

    expect(response.status).toBe(404);
  });
});
