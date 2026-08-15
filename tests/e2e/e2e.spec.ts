import { test, expect } from './electron.fixture';

test.describe('E2E QuincaStock Pro', () => {
  
  test('E2E-01: Connexion utilisateur', async ({ window }) => {
    // Wait for React to load
    await window.waitForSelector('text=QuincaStock Pro');
    
    // Fill login form
    await window.fill('input[type="email"]', 'admin@quincastock.local');
    await window.fill('input[type="password"]', 'admin123');
    await window.click('button:has-text("Se connecter")');
    
    // Expect to navigate to Dashboard
    await expect(window.locator('text=Tableau de bord')).toBeVisible({ timeout: 10000 });
  });

  test('E2E-02: Création d\'un produit', async ({ window }) => {
    // Login
    await window.fill('input[type="email"]', 'admin@quincastock.local');
    await window.fill('input[type="password"]', 'admin123');
    await window.click('button:has-text("Se connecter")');
    await expect(window.locator('text=Tableau de bord')).toBeVisible();

    // Navigate to Catalog
    await window.click('text=Catalogue');
    
    // Add product
    await window.click('text=Nouveau Produit');
    await window.fill('input[name="name"]', 'Produit de Test E2E');
    await window.fill('input[name="priceSale"]', '1500'); // Int
    await window.click('button:has-text("Enregistrer")');

    // Verify it appears in the list
    await expect(window.locator('text=Produit de Test E2E')).toBeVisible();
  });
});
