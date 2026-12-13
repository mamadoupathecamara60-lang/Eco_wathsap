'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { MOCK_PRODUCTS, MOCK_SHOPS, MOCK_VENDORS } from '@/data/mockData';
import { Currency, PaymentMethod, Product, Shop, VendorAccount } from '@/types';
import { FALLBACK_PRODUCT_IMAGE, slugify } from '@/utils/format';

const STORE_STORAGE_KEY = 'ecowatshap_store_v2';
const SESSION_STORAGE_KEY = 'ecowatshap_session_vendor_v2';

interface StoreState {
  shops: Shop[];
  products: Product[];
  vendors: VendorAccount[];
}

interface RegisterPayload {
  shopName: string;
  category: string;
  city: string;
  email: string;
  password: string;
  countryCode: string;
  whatsappPhone: string;
}

export interface ProductInput {
  name: string;
  price: number;
  category: string;
  description: string;
  imageUrl: string;
  inStock: boolean;
}

interface StoreContextValue {
  isHydrated: boolean;
  shops: Shop[];
  publicShops: Shop[];
  products: Product[];
  currentVendor: VendorAccount | null;
  currentShop: Shop | null;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  loginDemo: () => void;
  register: (payload: RegisterPayload) => { ok: boolean; error?: string };
  logout: () => void;
  getShopBySlug: (slug: string) => Shop | undefined;
  getShopProducts: (shopId: string) => Product[];
  updateShop: (
    shopId: string,
    updates: Partial<
      Pick<
        Shop,
        | 'name'
        | 'description'
        | 'category'
        | 'city'
        | 'logoUrl'
        | 'bannerUrl'
        | 'currency'
        | 'paymentMethods'
        | 'countryCode'
        | 'whatsappPhone'
        | 'isPublic'
      >
    >
  ) => void;
  addProduct: (shopId: string, data: ProductInput) => Product;
  updateProduct: (productId: string, data: ProductInput) => void;
  deleteProduct: (productId: string) => void;
  toggleProductStock: (productId: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const DEFAULT_STORE_STATE: StoreState = {
  shops: MOCK_SHOPS,
  products: MOCK_PRODUCTS,
  vendors: MOCK_VENDORS,
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoreState>(DEFAULT_STORE_STATE);
  const [currentVendorId, setCurrentVendorId] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedStore = window.localStorage.getItem(STORE_STORAGE_KEY);
      if (savedStore) {
        const parsed = JSON.parse(savedStore) as StoreState;
        if (parsed?.shops && parsed?.products && parsed?.vendors) {
          setState({
            ...parsed,
            shops: parsed.shops.map((s) => ({
              ...s,
              category: s.category || 'Mode & Vêtements',
              city: s.city || 'Conakry',
              isPublic: s.isPublic ?? true,
            })),
          });
        }
      }
      const savedVendorId = window.localStorage.getItem(SESSION_STORAGE_KEY);
      if (savedVendorId) {
        setCurrentVendorId(savedVendorId);
      }
    } catch {
      // Fallback silencieux sur les données mockées
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      if (currentVendorId) {
        window.localStorage.setItem(SESSION_STORAGE_KEY, currentVendorId);
      } else {
        window.localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      // Ignore
    }
  }, [currentVendorId, isHydrated]);

  const currentVendor =
    state.vendors.find((v) => v.id === currentVendorId) ?? null;

  const currentShop = currentVendor
    ? state.shops.find((s) => s.id === currentVendor.shopId) ?? null
    : null;

  const publicShops = state.shops.filter((s) => s.isPublic);

  const login = useCallback(
    (email: string, password: string) => {
      const normalizedEmail = email.trim().toLowerCase();
      const vendor = state.vendors.find(
        (v) =>
          v.email.toLowerCase() === normalizedEmail && v.password === password
      );

      if (!vendor) {
        return {
          ok: false,
          error: 'Email ou mot de passe incorrect.',
        };
      }

      setCurrentVendorId(vendor.id);
      return { ok: true };
    },
    [state.vendors]
  );

  const loginDemo = useCallback(() => {
    setCurrentVendorId('vendor-1');
  }, []);

  const register = useCallback(
    (payload: RegisterPayload) => {
      const normalizedEmail = payload.email.trim().toLowerCase();
      const alreadyExists = state.vendors.some(
        (v) => v.email.toLowerCase() === normalizedEmail
      );

      if (alreadyExists) {
        return {
          ok: false,
          error: 'Un compte vendeur existe déjà avec cet email.',
        };
      }

      const baseSlug = slugify(payload.shopName) || 'ma-boutique';
      let uniqueSlug = baseSlug;
      let suffix = 2;
      while (state.shops.some((s) => s.slug === uniqueSlug)) {
        uniqueSlug = `${baseSlug}-${suffix}`;
        suffix += 1;
      }

      const shopId = `shop-${Date.now()}`;
      const vendorId = `vendor-${Date.now()}`;

      const defaultCurrency: Currency =
        payload.countryCode === '+224'
          ? 'GNF'
          : payload.countryCode === '+33'
          ? 'EUR'
          : 'FCFA';

      const defaultPayments: PaymentMethod[] =
        payload.countryCode === '+224'
          ? ['Espèces', 'Orange Money', 'MTN MoMo']
          : ['Espèces', 'Orange Money', 'Wave'];

      const newShop: Shop = {
        id: shopId,
        slug: uniqueSlug,
        name: payload.shopName.trim(),
        description: `Bienvenue chez ${payload.shopName.trim()} à ${payload.city.trim()} ! Commandez facilement nos articles et recevez-les rapidement via WhatsApp.`,
        category: payload.category || 'Mode & Vêtements',
        city: payload.city.trim() || 'Conakry',
        logoUrl: FALLBACK_PRODUCT_IMAGE,
        bannerUrl: '',
        countryCode: payload.countryCode,
        whatsappPhone: payload.whatsappPhone.trim(),
        currency: defaultCurrency,
        paymentMethods: defaultPayments,
        isVerified: true,
        isPublic: true,
        email: normalizedEmail,
      };

      const newVendor: VendorAccount = {
        id: vendorId,
        email: normalizedEmail,
        password: payload.password,
        shopId,
      };

      setState((prev) => ({
        ...prev,
        shops: [newShop, ...prev.shops],
        vendors: [newVendor, ...prev.vendors],
      }));
      setCurrentVendorId(vendorId);

      return { ok: true };
    },
    [state.shops, state.vendors]
  );

  const logout = useCallback(() => {
    setCurrentVendorId(null);
  }, []);

  const getShopBySlug = useCallback(
    (slug: string) => state.shops.find((s) => s.slug === slug),
    [state.shops]
  );

  const getShopProducts = useCallback(
    (shopId: string) => state.products.filter((p) => p.shopId === shopId),
    [state.products]
  );

  const updateShop = useCallback(
    (
      shopId: string,
      updates: Partial<
        Pick<
          Shop,
          | 'name'
          | 'description'
          | 'category'
          | 'city'
          | 'logoUrl'
          | 'bannerUrl'
          | 'currency'
          | 'paymentMethods'
          | 'countryCode'
          | 'whatsappPhone'
          | 'isPublic'
        >
      >
    ) => {
      setState((prev) => ({
        ...prev,
        shops: prev.shops.map((shop) =>
          shop.id === shopId ? { ...shop, ...updates } : shop
        ),
      }));
    },
    []
  );

  const addProduct = useCallback((shopId: string, data: ProductInput): Product => {
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      shopId,
      name: data.name.trim(),
      price: Number(data.price) || 0,
      category: data.category.trim() || 'Général',
      description: data.description.trim(),
      imageUrl: data.imageUrl.trim() || FALLBACK_PRODUCT_IMAGE,
      inStock: data.inStock,
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      products: [newProduct, ...prev.products],
    }));

    return newProduct;
  }, []);

  const updateProduct = useCallback((productId: string, data: ProductInput) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId
          ? {
              ...p,
              name: data.name.trim(),
              price: Number(data.price) || 0,
              category: data.category.trim() || 'Général',
              description: data.description.trim(),
              imageUrl: data.imageUrl.trim() || FALLBACK_PRODUCT_IMAGE,
              inStock: data.inStock,
            }
          : p
      ),
    }));
  }, []);

  const deleteProduct = useCallback((productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
    }));
  }, []);

  const toggleProductStock = useCallback((productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId ? { ...p, inStock: !p.inStock } : p
      ),
    }));
  }, []);

  return (
    <StoreContext.Provider
      value={{
        isHydrated,
        shops: state.shops,
        publicShops,
        products: state.products,
        currentVendor,
        currentShop,
        login,
        loginDemo,
        register,
        logout,
        getShopBySlug,
        getShopProducts,
        updateShop,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleProductStock,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore doit être utilisé à l’intérieur de StoreProvider');
  }
  return ctx;
}
