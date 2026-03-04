import Router from '@koa/router';

import { healthCheckHandler } from './healthCheck.js';
import { smokeTestHandler } from './smokeTest.js';
import { v1router } from './v1/index.js';
import { v2router } from './v2/index.js';

export const router = new Router()
  .get('/health', healthCheckHandler)
  .get('/smoke', smokeTestHandler)
  .use('/v1', v1router.routes())
  .use('/v2', v2router.routes());
