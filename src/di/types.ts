import type { IConfigService } from '@/services/config.service';
import type { ILoggerService } from '@/services/logger.service';

export const DI_SYMBOLS = {
  IConfigService: Symbol.for('IConfigService'),
  ILoggerService: Symbol.for('ILoggerService'),
};

export interface DI_RETURN_TYPES {
  IConfigService: IConfigService;
  ILoggerService: ILoggerService;
}
