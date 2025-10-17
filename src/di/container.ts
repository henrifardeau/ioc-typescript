import { createContainer } from '@evyweb/ioctopus';

import { createConfigModule } from './modules/config.module';
import { createLoggerModule } from './modules/logger.module';
import { type DI_RETURN_TYPES, DI_SYMBOLS } from './types';

const ApplicationContainer = createContainer();

ApplicationContainer.load(Symbol('ConfigModule'), createConfigModule());
ApplicationContainer.load(Symbol('LoggerModule'), createLoggerModule());

export function getInjection<K extends keyof typeof DI_SYMBOLS>(
  symbol: K,
): DI_RETURN_TYPES[K] {
  return ApplicationContainer.get(DI_SYMBOLS[symbol]);
}
