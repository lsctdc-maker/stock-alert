export interface AppSettings {
  theme: 'dark' | 'light';
  soundAlert: boolean;
  autoStart: boolean;
  refreshInterval: number;
  minimizeToTray: boolean;
}

export const defaultSettings: AppSettings = {
  theme: 'dark',
  soundAlert: true,
  autoStart: false,
  refreshInterval: 5000,
  minimizeToTray: true,
};
