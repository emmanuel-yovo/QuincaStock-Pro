import { EventEmitter } from 'events';

export class ConnectivityService extends EventEmitter {
  private _isOnline: boolean = true;
  private intervalId: NodeJS.Timeout | null = null;

  constructor() {
    super();
    this.startChecking();
  }

  get isOnline() {
    return this._isOnline;
  }

  private async checkOnlineStatus() {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      await fetch('https://1.1.1.1', { mode: 'no-cors', signal: controller.signal });
      clearTimeout(timeoutId);

      if (!this._isOnline) {
        this._isOnline = true;
        this.emit('online');
      }
    } catch (error) {
      if (this._isOnline) {
        this._isOnline = false;
        this.emit('offline');
      }
    }
  }

  private startChecking() {
    this.checkOnlineStatus();
    this.intervalId = setInterval(() => this.checkOnlineStatus(), 5000);
  }

  stopChecking() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}

export const connectivityService = new ConnectivityService();
