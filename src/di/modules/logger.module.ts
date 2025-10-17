import { DI_SYMBOLS } from '@/di/types';
import { LoggerService } from '@/services/logger.service';
import { createModule } from '@evyweb/ioctopus';

export function createLoggerModule() {
  const loggerModule = createModule();

  loggerModule
    .bind(DI_SYMBOLS.ILoggerService)
    .toClass(LoggerService, [DI_SYMBOLS.IConfigService]);

  return loggerModule;
}
