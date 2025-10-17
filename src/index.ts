import 'reflect-metadata';

import { getInjection } from './di/container';

const loggerService = getInjection('ILoggerService');

loggerService.log('Hello from bun!');
