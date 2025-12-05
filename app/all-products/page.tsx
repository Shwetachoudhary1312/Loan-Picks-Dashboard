"use client";

import { useState } from "react";
import { ProductCard } from "@/components/product-card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

const allProducts = [
  {
    id: "1",
    name: "Quick Personal Loan",
    bank: "HDFC",
    rate: 10.5,
    badges: ["Low APR", "No Prepayment Fee", "Fast Disbursal"],
    min_credit_score: 750,
    min_income: 25000,
  },
  {
    id: "2",
    name: "EduFuture Loan",
    bank: "SBI",
    rate: 8.5,
    badges: ["Low APR", "No Prepayment Fee", "Credit Score ≥ 650"],
    min_credit_score: 650,
    min_income: 15000,
  },
  {
    id: "3",
    name: "Dream Home",
    bank: "ICICI",
    rate: 8.75,
    badges: ["Low APR", "No Prepayment Fee"],
    min_credit_score: 700,
    min_income: 50000,
  },
  {
    id: "4",
    name: "Super Bike Loan",
    bank: "Axis",
    rate: 11.0,
    badges: ["Minimal Docs", "Instant Approval"],
    min_credit_score: 600,
    min_income: 20000,
  },
  {
    id: "5",
    name: "Flexi Credit Line",
    bank: "IDFC",
    rate: 13.5,
    badges: ["Flexible Repayment", "100% Digital"],
    min_credit_score: 700,
    min_income: 30000,
  },
];

export default function AllProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [maxApr, setMaxApr] = useState(20);
  const [userCreditScore, setUserCreditScore] = useState<string>("");
  const [userIncome, setUserIncome] = useState<string>("");

  // Filter Logic
  const filteredProducts = allProducts.filter((product) => {
    // 1. Bank Name Search
    const matchesSearch =
      product.bank.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase());

    // 2. APR Slider
    const matchesApr = product.rate <= maxApr;

    // 3. Credit Score Check (If user entered one)
    const matchesCredit = userCreditScore
      ? product.min_credit_score <= parseInt(userCreditScore)
      : true;

    // 4. Income Check (If user entered one)
    const matchesIncome = userIncome
      ? product.min_income <= parseInt(userIncome)
      : true;

    return matchesSearch && matchesApr && matchesCredit && matchesIncome;
  });

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          All Loan Products
        </h1>
        <p className="text-slate-600 mb-8">
          Browse and filter all available loans.
        </p>

        {/* --- FILTERS CONTAINER --- */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-8 space-y-6">
          
          {/* Row 1: Search and Slider */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium mb-1 block">Search Bank</label>
              <Input
                placeholder="e.g. HDFC, SBI..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">
                Max APR: {maxApr}%
              </label>
              <Slider
                defaultValue={[20]}
                max={20}
                step={0.5}
                onValueChange={(val) => setMaxApr(val[0])}
                className="py-4"
              />
            </div>
          </div>

          {/* Row 2: Score and Income */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium mb-1 block">My Credit Score</label>
              <Input
                type="number"
                placeholder="e.g. 750"
                value={userCreditScore}
                onChange={(e) => setUserCreditScore(e.target.value)}
              />
              <p className="text-xs text-slate-400 mt-1">
                Hides loans that require a higher score.
              </p>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">My Monthly Income (₹)</label>
              <Input
                type="number"
                placeholder="e.g. 25000"
                value={userIncome}
                onChange={(e) => setUserIncome(e.target.value)}
              />
              <p className="text-xs text-slate-400 mt-1">
                Hides loans that require a higher income.
              </p>
            </div>
          </div>
        </div>

        {/* --- RESULTS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              bank={product.bank}
              rate={product.rate}
              badges={product.badges}
              min_credit_score={product.min_credit_score}
              min_income={product.min_income}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            <p>No loans found.</p>
            <button 
              onClick={() => {
                setSearchQuery("");
                setMaxApr(20);
                setUserCreditScore("");
                setUserIncome("");
              }}
              className="text-blue-600 underline mt-2"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}