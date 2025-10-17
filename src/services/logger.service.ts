import type { IConfigService } from './config.service';

export interface ILoggerService {
  log: (message: string) => void;
}

export class LoggerService implements ILoggerService {
  constructor(private readonly configService: IConfigService) {}

  public log(message: string) {
    const env = this.configService.get('NODE_ENV');

    console.log(message, env);
  }
}
