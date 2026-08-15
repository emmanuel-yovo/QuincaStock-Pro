import { EventEmitter } from 'events';

export class ConnectivityService extends EventEmitter {
  private _isOnline: boolean = false;
  private intervalId: NodeJS.Timeout | null = null;

  constructor() {
    super();
    this.startChecking();
  }

  get isOnline() {
    return this._isOnline;
  }

  private startChecking() {
    // Basic connectivity check simulation
    // In a real Electron app, we could use net.isOnline or similar native checks,
    // or ping a known reliable server like 8.8.8.8 or our Supabase instance URL.
    this.intervalId = setInterval(async () => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);
        // Using a reliable public endpoint for testing connectivity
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
    }, 5000);
  }

  stopChecking() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}

export const connectivityService = new ConnectivityService();
