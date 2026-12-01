import firebaseConfig from '../../firebase-applet-config.json';
import {
  ALL_PAYMENT_METHODS,
  type PaymentMethod,
  type Product,
  type StoreSettings,
} from '../types';
import { resolveBundledAssetUrl } from './assetResolver';

const CACHE_KEY = `nexus_public_menu_cache_v1:${firebaseConfig.projectId}:${firebaseConfig.firestoreDatabaseId || 'default'}`;

interface CachedPublicMenu {
  store?: StoreSettings;
  hasProductsSnapshot?: boolean;
  products?: Product[];
}

const warmedImageUrls = new Set<string>();

function readRawCache(): CachedPublicMenu | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed as CachedPublicMenu;
  } catch {
    return null;
  }
}

function writeRawCache(next: CachedPublicMenu): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(next));
  } catch {
    // Ignora falhas de quota ou modo privado restrito
  }
}

export function loadCachedPublicStore(): StoreSettings | null {
  const cached = readRawCache();
  const s = cached?.store;
  if (!s || typeof s.name !== 'string' || !s.name.trim()) return null;

  const paymentMethods = Array.isArray(s.paymentMethods)
    ? s.paymentMethods.filter((m): m is PaymentMethod =>
        ALL_PAYMENT_METHODS.includes(m as PaymentMethod)
      )
    : [];

  return {
    id: typeof s.id === 'string' ? s.id : 'default',
    name: s.name,
    subtitle: typeof s.subtitle === 'string' ? s.subtitle : '',
    logoUrl: resolveBundledAssetUrl(typeof s.logoUrl === 'string' ? s.logoUrl : ''),
    logoStoragePath:
      typeof s.logoStoragePath === 'string' ? s.logoStoragePath : undefined,
    phone: typeof s.phone === 'string' ? s.phone : '',
    address: typeof s.address === 'string' ? s.address : '',
    openingHours: typeof s.openingHours === 'string' ? s.openingHours : '',
    deliveryEstimate:
      typeof s.deliveryEstimate === 'string' ? s.deliveryEstimate : '20-30 min',
    deliveryFee:
      typeof s.deliveryFee === 'number' && Number.isFinite(s.deliveryFee)
        ? s.deliveryFee
        : 5,
    paymentMethods:
      paymentMethods.length > 0 ? paymentMethods : ['Pix', 'Dinheiro', 'Cartão'],
    isOpen: typeof s.isOpen === 'boolean' ? s.isOpen : true,
    updatedAt: typeof s.updatedAt === 'string' ? s.updatedAt : undefined,
  };
}

export function loadCachedPublicProducts(): {
  hasSnapshot: boolean;
  products: Product[];
} {
  const cached = readRawCache();
  if (!cached?.hasProductsSnapshot || !Array.isArray(cached.products)) {
    return { hasSnapshot: false, products: [] };
  }

  const products: Product[] = [];
  for (const item of cached.products) {
    if (!item || typeof item.id !== 'string' || typeof item.name !== 'string') {
      continue;
    }
    products.push({
      id: item.id,
      name: item.name,
      category: item.category,
      price: typeof item.price === 'number' ? item.price : 0,
      ingredients: typeof item.ingredients === 'string' ? item.ingredients : '',
      description: typeof item.description === 'string' ? item.description : '',
      imageUrl: resolveBundledAssetUrl(
        typeof item.imageUrl === 'string' ? item.imageUrl : ''
      ),
      imageStoragePath:
        typeof item.imageStoragePath === 'string'
          ? item.imageStoragePath
          : undefined,
      available: Boolean(item.available),
      createdAt: typeof item.createdAt === 'string' ? item.createdAt : undefined,
      updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : undefined,
    });
  }

  return { hasSnapshot: true, products };
}

export function saveCachedPublicStore(store: StoreSettings): void {
  const existing = readRawCache() ?? {};
  writeRawCache({
    ...existing,
    store,
  });
}

export function saveCachedPublicProducts(products: Product[]): void {
  const existing = readRawCache() ?? {};
  writeRawCache({
    ...existing,
    hasProductsSnapshot: true,
    products,
  });
}

export function areStoreSettingsEqual(
  a: StoreSettings,
  b: StoreSettings
): boolean {
  if (a === b) return true;
  if (
    a.id !== b.id ||
    a.name !== b.name ||
    a.subtitle !== b.subtitle ||
    a.logoUrl !== b.logoUrl ||
    a.logoStoragePath !== b.logoStoragePath ||
    a.phone !== b.phone ||
    a.address !== b.address ||
    a.openingHours !== b.openingHours ||
    a.deliveryEstimate !== b.deliveryEstimate ||
    a.deliveryFee !== b.deliveryFee ||
    a.isOpen !== b.isOpen
  ) {
    return false;
  }
  if (a.paymentMethods.length !== b.paymentMethods.length) return false;
  for (let i = 0; i < a.paymentMethods.length; i += 1) {
    if (a.paymentMethods[i] !== b.paymentMethods[i]) return false;
  }
  return true;
}

export function areProductsEqual(a: Product[], b: Product[]): boolean {
  if (a === b) return true;
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    const p1 = a[i];
    const p2 = b[i];
    if (
      p1.id !== p2.id ||
      p1.name !== p2.name ||
      p1.category !== p2.category ||
      p1.price !== p2.price ||
      p1.ingredients !== p2.ingredients ||
      p1.description !== p2.description ||
      p1.imageUrl !== p2.imageUrl ||
      p1.imageStoragePath !== p2.imageStoragePath ||
      p1.available !== p2.available
    ) {
      return false;
    }
  }
  return true;
}

/**
 * Pré-carrega imagens no cache do navegador e no Cache Storage do Service Worker
 * sem bloquear a renderização da tela.
 */
export function prewarmImages(rawUrls: Array<string | undefined>): void {
  if (typeof window === 'undefined' || typeof Image === 'undefined') return;

  for (const rawUrl of rawUrls) {
    const resolved = resolveBundledAssetUrl(rawUrl);
    if (!resolved || resolved.startsWith('data:') || resolved.startsWith('blob:')) {
      continue;
    }
    if (warmedImageUrls.has(resolved)) continue;
    warmedImageUrls.add(resolved);

    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.decoding = 'async';
    img.src = resolved;
  }
}
