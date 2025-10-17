import { DI_SYMBOLS } from '@/di/types';
import { ConfigService } from '@/services/config.service';
import { createModule } from '@evyweb/ioctopus';

export function createConfigModule() {
  const configModule = createModule();

  configModule.bind(DI_SYMBOLS.IConfigService).toClass(ConfigService);

  return configModule;
}
