-- Run this in the Supabase SQL Editor

create extension if not exists "uuid-ossp";

CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  bank TEXT NOT NULL,
  type TEXT CHECK (type IN ('personal', 'education', 'vehicle', 'home', 'credit_line', 'debt_consolidation')),
  rate_apr NUMERIC NOT NULL,
  min_income NUMERIC NOT NULL,
  min_credit_score INT NOT NULL,
  tenure_min_months INT DEFAULT 6,
  tenure_max_months INT DEFAULT 60,
  processing_fee_pct NUMERIC DEFAULT 0,
  prepayment_allowed BOOLEAN DEFAULT TRUE,
  disbursal_speed TEXT DEFAULT 'standard',
  docs_level TEXT DEFAULT 'standard',
  summary TEXT,
  faq JSONB DEFAULT '[]',
  terms JSONB DEFAULT '{}'
);

-- Seed Data (Requirement: At least 10 products)
INSERT INTO products (name, bank, type, rate_apr, min_income, min_credit_score, summary, disbursal_speed)
VALUES 
('Quick Personal Loan', 'HDFC', 'personal', 10.5, 25000, 750, 'Fast approval for salaried employees.', 'instant'),
('EduFuture Loan', 'SBI', 'education', 8.5, 15000, 650, 'Low interest for students.', 'standard'),
('Dream Home Loan', 'ICICI', 'home', 8.75, 50000, 700, 'Affordable home loans.', 'standard'),
('Car Zoom Loan', 'Axis', 'vehicle', 9.25, 30000, 700, 'Get your dream car.', 'instant'),
('Study Abroad', 'HDFC', 'education', 11.0, 40000, 680, 'Tuition coverage.', 'standard'),
('Tech Upgrade', 'Bajaj', 'personal', 14.0, 20000, 650, 'Instant financing for electronics.', 'instant'),
('Debt Clear', 'Kotak', 'debt_consolidation', 12.5, 35000, 720, 'Merge your EMIs.', 'standard'),
('Flexi Credit', 'IDFC', 'credit_line', 13.0, 28000, 700, 'Withdraw as you need.', 'instant'),
('Home Reno', 'SBI', 'home', 9.0, 45000, 700, 'Renovate your home.', 'standard'),
('SuperBike Loan', 'HDFC', 'vehicle', 10.0, 35000, 720, 'For premium bikes.', 'standard');