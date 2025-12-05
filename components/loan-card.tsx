import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Product } from "@/types"
import { getProductBadges } from "@/lib/utils"
import { MessageSquare } from "lucide-react"

interface LoanCardProps {
  product: Product;
  onChatClick: (product: Product) => void;
  isBestMatch?: boolean;
}

export function LoanCard({ product, onChatClick, isBestMatch }: LoanCardProps) {
  const badges = getProductBadges(product);

  return (
    <Card className={`relative flex flex-col ${isBestMatch ? 'border-2 border-green-500 shadow-lg' : ''}`}>
      {isBestMatch && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
          Best Match
        </div>
      )}
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>{product.name}</CardTitle>
            <p className="text-sm text-gray-500">{product.bank}</p>
          </div>
          <div className="text-xl font-bold text-blue-600">{product.rate_apr}% <span className="text-xs text-gray-400 font-normal">APR</span></div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex flex-wrap gap-2">
          {badges.map((badge) => (
            <Badge key={badge} variant="secondary" className="text-xs">
              {badge}
            </Badge>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm mt-4">
          <div>
            <p className="text-gray-500">Min Credit</p>
            <p className="font-medium">{product.min_credit_score}</p>
          </div>
          <div>
            <p className="text-gray-500">Min Income</p>
            <p className="font-medium">₹{product.min_income.toLocaleString()}</p>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full gap-2" onClick={() => onChatClick(product)}>
          <MessageSquare size={16} />
          Ask About Product
        </Button>
      </CardFooter>
    </Card>
  )
}