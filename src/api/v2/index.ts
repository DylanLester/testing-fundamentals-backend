import Router from '@koa/router';

import { getTodosHandler } from './todos/getTodos.js';
import { postTodoHandler } from './todos/postTodo.js';

import { jsonBodyParser } from '#src/framework/bodyParser.js';

export const v2router = new Router()
  .get('/todos', getTodosHandler)
  .post('/todos', jsonBodyParser, postTodoHandler);
