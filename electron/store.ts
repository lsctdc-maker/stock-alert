const electron = require('electron');
const { app } = electron;
import * as fs from 'fs';
import * as path from 'path';

interface StoreSchema {
  watchlist: Array<{
    code: string;
    name: string;
    alerts: {
      upper: number | null;
      lower: number | null;
      enabled: boolean;
    };
  }>;
  settings: {
    theme: 'dark' | 'light';
    soundAlert: boolean;
    autoStart: boolean;
    refreshInterval: number;
    minimizeToTray: boolean;
  };
}

const defaultData: StoreSchema = {
  watchlist: [],
  settings: {
    theme: 'dark',
    soundAlert: true,
    autoStart: false,
    refreshInterval: 5000,
    minimizeToTray: true,
  },
};

class JsonStore {
  private filePath: string = '';
  private data: StoreSchema = { ...defaultData };
  private initialized: boolean = false;

  private ensureInitialized(): void {
    if (!this.initialized) {
      const userDataPath = app.getPath('userData');
      this.filePath = path.join(userDataPath, 'config.json');
      this.data = this.load();
      this.initialized = true;
    }
  }

  private load(): StoreSchema {
    try {
      if (fs.existsSync(this.filePath)) {
        const content = fs.readFileSync(this.filePath, 'utf-8');
        return { ...defaultData, ...JSON.parse(content) };
      }
    } catch (error) {
      console.error('Failed to load config:', error);
    }
    return { ...defaultData };
  }

  private save(): void {
    try {
      const dir = path.dirname(this.filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (error) {
      console.error('Failed to save config:', error);
    }
  }

  get<K extends keyof StoreSchema>(key: K): StoreSchema[K] {
    this.ensureInitialized();
    return this.data[key];
  }

  set<K extends keyof StoreSchema>(key: K, value: StoreSchema[K]): void {
    this.ensureInitialized();
    this.data[key] = value;
    this.save();
  }
}

export const store = new JsonStore();
export type { StoreSchema };
export { JsonStore };
