import { BrowserWindow } from 'electron';
import fs from 'fs';
import path from 'path';

export interface PrintOptions {
  htmlContent: string;
  silent?: boolean;
  deviceName?: string;
  pageSize?: '58mm' | '80mm' | 'A4';
}

export const printerService = {
  /**
   * Crée une fenêtre cachée pour rendre le HTML et l'imprimer/générer en PDF
   */
  async _createHiddenWindow(htmlContent: string, pageSize: string): Promise<BrowserWindow> {
    const width = pageSize === '58mm' ? 220 : pageSize === '80mm' ? 300 : 800;

    const win = new BrowserWindow({
      width,
      height: 600,
      show: false,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
      },
    });

    const htmlWrapper = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            @page { margin: 0; }
            body { 
              font-family: monospace; 
              font-size: 12px; 
              margin: 0; 
              padding: 10px;
              color: black;
            }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
      </html>
    `;

    await win.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(htmlWrapper)}`);

    // Attendre que tout soit rendu
    await new Promise((resolve) => setTimeout(resolve, 500));

    return win;
  },

  /**
   * Imprime le contenu sur une imprimante physique (Thermique ou standard)
   */
  async printReceipt(options: PrintOptions): Promise<boolean> {
    const win = await this._createHiddenWindow(options.htmlContent, options.pageSize || '80mm');

    return new Promise((resolve, reject) => {
      win.webContents.print(
        {
          silent: options.silent ?? true,
          printBackground: true,
          deviceName: options.deviceName,
        },
        (success, errorType) => {
          win.close();
          if (!success) {
            console.error(`Erreur d'impression: ${errorType}`);
            return reject(new Error(`Impression échouée: ${errorType}`));
          }
          resolve(true);
        },
      );
    });
  },

  /**
   * Génère un fichier PDF à partir du HTML
   */
  async generatePDF(options: PrintOptions, outputPath: string): Promise<string> {
    const win = await this._createHiddenWindow(options.htmlContent, options.pageSize || 'A4');

    try {
      const pdfData = await win.webContents.printToPDF({
        printBackground: true,
        pageSize: options.pageSize === 'A4' ? 'A4' : 'A4', // Electron accepte des strings predefinies ou des objets custom
        // On pourrait définir des dimensions exactes en microns pour 58mm/80mm si besoin
      });

      fs.writeFileSync(outputPath, pdfData);
      return outputPath;
    } catch (error) {
      console.error('Erreur de génération PDF:', error);
      throw error;
    } finally {
      win.close();
    }
  },
};
