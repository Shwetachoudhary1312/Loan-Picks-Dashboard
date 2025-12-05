import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
// Import the new Chat Sheet we just made
import { ProductChatSheet } from "./product-chat-sheet";

interface ProductProps {
  id: string;
  name: string;
  bank: string;
  rate: number;
  badges: string[];
  min_credit_score: number;
  min_income: number;
}

export function ProductCard({
  id,
  name,
  bank,
  rate,
  badges,
  min_credit_score,
  min_income,
}: ProductProps) {
  
  // Create a product object to pass to the chat
  const productData = { id, name, bank, rate };

  return (
    <Card className="w-full border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg font-bold text-slate-900">
              {name}
            </CardTitle>
            <CardDescription className="text-slate-500 uppercase text-xs font-semibold mt-1">
              {bank}
            </CardDescription>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-blue-600">{rate}%</span>
            <span className="text-xs text-slate-400 block uppercase">APR</span>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex flex-wrap gap-2 mb-6">
          {badges.map((badge, index) => (
            <Badge key={index} variant="secondary" className="bg-slate-100 text-slate-700 hover:bg-slate-200">
              {badge}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-slate-400 text-xs">Min Credit</p>
            <p className="font-semibold text-slate-700">{min_credit_score}</p>
          </div>
          <div>
            <p className="text-slate-400 text-xs">Min Income</p>
            <p className="font-semibold text-slate-700">₹{min_income.toLocaleString()}</p>
          </div>
        </div>
      </CardContent>

      <CardFooter>
        {/* We replaced the old <Button> with our new Chat Component */}
        <ProductChatSheet product={productData} />
      </CardFooter>
    </Card>
  );
}