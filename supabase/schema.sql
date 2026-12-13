-- Schéma SQL Supabase pour Ecowatshap
-- Exécuter dans l'éditeur SQL de votre projet Supabase

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.shops (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Mode & Vêtements',
  city TEXT NOT NULL DEFAULT 'Conakry',
  logo_url TEXT,
  banner_url TEXT,
  whatsapp_number TEXT NOT NULL,
  country_code TEXT NOT NULL DEFAULT '+224',
  currency TEXT NOT NULL DEFAULT 'GNF' CHECK (currency IN ('GNF', 'FCFA', 'EUR', 'USD')),
  payment_methods TEXT[] NOT NULL DEFAULT ARRAY['Espèces', 'Orange Money'],
  is_verified BOOLEAN NOT NULL DEFAULT TRUE,
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
  category TEXT NOT NULL DEFAULT 'Général',
  image_url TEXT NOT NULL,
  in_stock BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index pour des requêtes rapides sur la vitrine publique
CREATE INDEX IF NOT EXISTS idx_shops_slug ON public.shops(slug);
CREATE INDEX IF NOT EXISTS idx_products_shop_id ON public.products(shop_id);

-- Row Level Security (RLS)
ALTER TABLE public.shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Lecture publique des boutiques et produits pour les vitrines (/boutique/[slug])
CREATE POLICY "Lecture publique des boutiques" ON public.shops
  FOR SELECT USING (true);

CREATE POLICY "Lecture publique des produits" ON public.products
  FOR SELECT USING (true);

-- Modification réservée au vendeur propriétaire
CREATE POLICY "Le vendeur gère sa boutique" ON public.shops
  FOR ALL USING (auth.uid() = owner_id);

CREATE POLICY "Le vendeur gère ses produits" ON public.products
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.shops s
      WHERE s.id = products.shop_id AND s.owner_id = auth.uid()
    )
  );
