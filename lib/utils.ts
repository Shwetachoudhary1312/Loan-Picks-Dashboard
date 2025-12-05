import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { Product } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getProductBadges(product: Product): string[] {
  const badges: string[] = []

  if (product.rate_apr < 11) badges.push("Low APR")
  if (product.prepayment_allowed) badges.push("No Prepayment Fee")
  if (product.disbursal_speed === 'instant') badges.push("Fast Disbursal")
  if (product.docs_level === 'low') badges.push("Low Docs")
  if (product.min_credit_score < 700) badges.push("Credit Score ≥ 650")
  
  return badges.slice(0, 3) 
}