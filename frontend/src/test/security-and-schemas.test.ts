import { describe, expect, it } from 'vitest';
import {
  formatLocalPhone,
  isSafeHttpUrl,
  sanitizeStorageFilename,
} from '@/lib/security';
import { productSchema } from '@/modules/products/schemas/product.schema';
import { translate } from '@/i18n';

describe('Security & Validation Utilities', () => {
  it('sanitizes unsafe storage filenames', () => {
    expect(sanitizeStorageFilename('my product (1) /../../test.png')).toBe(
      'my_product_1_.._.._test.png',
    );
  });

  it('validates Somaliland phone numbers', () => {
    expect(formatLocalPhone('+252634411223')).toBe('+252 63 441 1223');
    expect(formatLocalPhone('invalid')).toBeNull();
  });

  it('blocks unsafe URL protocols', () => {
    expect(isSafeHttpUrl('https://hargeisa-electronics.com')).toBe(true);
    expect(isSafeHttpUrl('javascript:alert(1)')).toBe(false);
  });
});

describe('Product Schema & Bilingual i18n', () => {
  it('validates a complete retail & wholesale product payload', () => {
    const parsed = productSchema.safeParse({
      name: 'Samsung Galaxy S24 Ultra',
      sku: 'SAM-S24U-256',
      brandId: '11111111-1111-4111-8111-111111111111',
      model: 'SM-S928B',
      categoryId: '22222222-2222-4222-8222-222222222222',
      purchasePrice: 920,
      retailPrice: 1120,
      wholesalePrice: 1020,
      stockQuantity: 15,
      minStockLevel: 3,
      tracksSerialOrImei: true,
      warrantyPeriodMonths: 12,
      status: 'active',
    });
    expect(parsed.success).toBe(true);
  });

  it('translates UI strings between English and Somali', () => {
    expect(translate('en', 'app.signOut')).toBe('Sign Out');
    expect(translate('so', 'app.signOut')).toBe('Ka Bax');
  });
});
