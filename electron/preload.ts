const electron = require('electron');
const { contextBridge, ipcRenderer } = electron;

contextBridge.exposeInMainWorld('electron', {
  // Storage
  getWatchlist: () => ipcRenderer.invoke('storage:getWatchlist'),
  saveWatchlist: (watchlist: any[]) => ipcRenderer.invoke('storage:saveWatchlist', watchlist),
  getSettings: () => ipcRenderer.invoke('storage:getSettings'),
  saveSettings: (settings: any) => ipcRenderer.invoke('storage:saveSettings', settings),

  // Notifications
  sendNotification: (data: any) => ipcRenderer.invoke('notification:send', data),

  // Window
  minimizeToTray: () => ipcRenderer.invoke('window:minimizeToTray'),

  // Stock API (via main process to avoid CORS)
  fetchStockPrice: (code: string) => ipcRenderer.invoke('stock:fetchPrice', code),
  searchStock: (query: string) => ipcRenderer.invoke('stock:search', query),
});
