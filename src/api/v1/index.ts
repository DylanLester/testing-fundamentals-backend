import Router from '@koa/router';

import { getTodosHandler, postTodoHandler } from './todos/index.js';

import { jsonBodyParser } from '#src/framework/bodyParser.js';

export const v1router = new Router()
  .get('/todos', getTodosHandler)
  .post('/todos', jsonBodyParser, postTodoHandler);
