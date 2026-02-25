
import { test, expect } from '@playwright/test';

test.describe('Password Validation Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://bugeater.web.app/app/challenge/exploratory/restorePassword');
  });


  test('should accept valid password', async ({ page }) => {
    const validPassword = 'Abc1!';
    
    await page.fill('input[placeholder="Новый пароль"]', validPassword);
    await page.click('button:has-text("Сохранить")');
    

    await expect(page.locator('.success')).toBeVisible();
  });

  
  test('should reject password less than 4 characters', async ({ page }) => {
    const shortPassword = 'A1!';
    
    await page.fill('input[placeholder="Новый пароль"]', shortPassword);
    await page.click('button:has-text("Сохранить")');
    
   
    await expect(page.locator('.error, .invalid')).toBeVisible();
    await expect(page.locator('text=Невалидный пароль')).toBeVisible();
  });


  test('should reject password without uppercase', async ({ page }) => {
    const noUppercase = 'abc123!';
    
    await page.fill('input[placeholder="Новый пароль"]', noUppercase);
    await page.click('button:has-text("Сохранить")');
    
    
    await expect(page.locator('text=Невалидный пароль')).toBeVisible();
  });
});