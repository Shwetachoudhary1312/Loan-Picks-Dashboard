import { ProductCard } from "@/components/product-card";

// Mock Data for Top Matches
const topMatches = [
  {
    id: "1",
    name: "Quick Personal Loan",
    bank: "HDFC",
    rate: 10.5,
    badges: ["Best Match", "Low APR", "No Prepayment Fee"],
    min_credit_score: 750,
    min_income: 25000,
  },
  {
    id: "2",
    name: "EduFuture Loan",
    bank: "SBI",
    rate: 8.5,
    badges: ["Low APR", "Student Friendly"],
    min_credit_score: 650,
    min_income: 15000,
  },
  {
    id: "3",
    name: "Dream Home",
    bank: "ICICI",
    rate: 8.75,
    badges: ["Long Tenure", "Fast Processing"],
    min_credit_score: 700,
    min_income: 50000,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-left">
          <h1 className="text-3xl font-bold text-slate-900">
            Loan Picks Dashboard
          </h1>
          <p className="text-slate-500 mt-2">
            Your personalized loan recommendations.
          </p>
        </div>

        <h2 className="text-xl font-semibold text-slate-800 mt-8">
          Top Matches
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topMatches.map((product) => (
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
      </div>
    </div>
  );
}