import log from 'electron-log';
import { app } from 'electron';
import path from 'node:path';
import { pathService } from './path.service';

// Regex pour masquer
const JWT_REGEX = /eyJ[a-zA-Z0-9_-]+\.eyJ[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+/g;
const PASSWORD_REGEX = /"password"\s*:\s*"[^"]+"/gi;

if (app) {
  log.transports.file.resolvePathFn = () =>
    path.join(pathService.getLogsPath(), 'quincastock.log');
}

// Limite de 50MB, max 14 fichiers (par défaut electron-log garde les vieux fichiers via archive)
log.transports.file.maxSize = 50 * 1024 * 1024;
log.transports.file.level = 'debug';

log.hooks.push((message) => {
  // Masquage des données sensibles
  message.data = message.data.map((dataItem) => {
    if (typeof dataItem === 'string') {
      return dataItem
        .replace(JWT_REGEX, '[MASKED_JWT]')
        .replace(PASSWORD_REGEX, '"password":"[MASKED]"');
    }
    if (typeof dataItem === 'object' && dataItem !== null) {
      try {
        const stringified = JSON.stringify(dataItem);
        const masked = stringified
          .replace(JWT_REGEX, '[MASKED_JWT]')
          .replace(PASSWORD_REGEX, '"password":"[MASKED]"');
        return JSON.parse(masked);
      } catch (e) {
        // En cas de structure circulaire
        return '[Unserializable Object]';
      }
    }
    return dataItem;
  });
  return message;
});

export const logger = {
  info: (...args: any[]) => log.info(...args),
  warn: (...args: any[]) => log.warn(...args),
  error: (...args: any[]) => log.error(...args),
  debug: (...args: any[]) => log.debug(...args),
};
