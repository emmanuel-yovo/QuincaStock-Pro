import { test as base, _electron as electron, ElectronApplication, Page } from '@playwright/test';
import path from 'node:path';

let electronApp: ElectronApplication;

export const test = base.extend<{
  window: Page;
}>({
  window: async ({}, use) => {
    // Launch Electron
    electronApp = await electron.launch({
      args: ['.'],
      env: {
        ...process.env,
        NODE_ENV: 'test',
        // Si vous avez besoin de désactiver l'auto-updater ou autre pour les tests
      },
    });

    // Wait for the first window
    const window = await electronApp.firstWindow();
    
    // Pass it to the test
    await use(window);

    // Clean up
    await electronApp.close();
  },
});

export { expect } from '@playwright/test';
