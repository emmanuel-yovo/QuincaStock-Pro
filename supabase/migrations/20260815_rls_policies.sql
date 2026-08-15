-- Phase 11 : Supabase RLS (Row Level Security) pour Multi-Tenant

-- 1. Activation de RLS sur toutes les tables
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Company" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Product" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Category" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Supplier" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Customer" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Sale" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "SaleItem" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Payment" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Purchase" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PurchaseItem" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "StockMovement" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Expense" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "CashMovement" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "CashSession" ENABLE ROW LEVEL SECURITY;

-- Fonction d'extraction du companyId depuis le JWT
-- Supabase insère les claims dans auth.jwt()
CREATE OR REPLACE FUNCTION auth.company_id() RETURNS text AS $$
  SELECT (current_setting('request.jwt.claims', true)::jsonb -> 'app_metadata' ->> 'companyId')::text;
$$ LANGUAGE SQL STABLE;

-- 2. Création des Policies Multi-Tenant
-- (Isolation par companyId)

-- Products
CREATE POLICY "Products are isolated by company" ON "Product"
  FOR ALL USING ("companyId" = auth.company_id());

-- Categories
CREATE POLICY "Categories are isolated by company" ON "Category"
  FOR ALL USING ("companyId" = auth.company_id());

-- Customers
CREATE POLICY "Customers are isolated by company" ON "Customer"
  FOR ALL USING ("companyId" = auth.company_id());

-- Suppliers
CREATE POLICY "Suppliers are isolated by company" ON "Supplier"
  FOR ALL USING ("companyId" = auth.company_id());

-- Users (Can only read users in the same company)
CREATE POLICY "Users are isolated by company" ON "User"
  FOR SELECT USING ("companyId" = auth.company_id());

-- Company (Can only read their own company info)
CREATE POLICY "Company info is readable by users" ON "Company"
  FOR SELECT USING ("id" = auth.company_id());

-- 3. Sécurité Append-Only (Interdiction des UPDATE/DELETE sur les tables financières)

-- Sales (Append-Only)
CREATE POLICY "Sales are isolated by company and Append-Only" ON "Sale"
  FOR SELECT USING ("companyId" = auth.company_id());

CREATE POLICY "Sales Insert" ON "Sale"
  FOR INSERT WITH CHECK ("companyId" = auth.company_id());

-- SaleItems (Append-Only)
CREATE POLICY "SaleItems are isolated by company and Append-Only" ON "SaleItem"
  FOR SELECT USING ("companyId" = auth.company_id());
CREATE POLICY "SaleItems Insert" ON "SaleItem"
  FOR INSERT WITH CHECK ("companyId" = auth.company_id());

-- Payments (Append-Only)
CREATE POLICY "Payments are isolated by company and Append-Only" ON "Payment"
  FOR SELECT USING ("companyId" = auth.company_id());
CREATE POLICY "Payments Insert" ON "Payment"
  FOR INSERT WITH CHECK ("companyId" = auth.company_id());

-- StockMovements (Append-Only)
CREATE POLICY "StockMovements isolated by company and Append-Only" ON "StockMovement"
  FOR SELECT USING ("companyId" = auth.company_id());
CREATE POLICY "StockMovements Insert" ON "StockMovement"
  FOR INSERT WITH CHECK ("companyId" = auth.company_id());

-- CashMovements (Append-Only)
CREATE POLICY "CashMovements isolated by company and Append-Only" ON "CashMovement"
  FOR SELECT USING ("companyId" = auth.company_id());
CREATE POLICY "CashMovements Insert" ON "CashMovement"
  FOR INSERT WITH CHECK ("companyId" = auth.company_id());
