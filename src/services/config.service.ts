export interface IConfigService {
  get: (key: string) => string | null;
}

export class ConfigService implements IConfigService {
  public get(key: string): string | null {
    return process.env[key] || null;
  }
}
