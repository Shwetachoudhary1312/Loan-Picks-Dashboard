import { z } from "zod"

// Matches database schema exactly
export const ProductSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  bank: z.string(),
  type: z.enum(['personal', 'education', 'vehicle', 'home', 'credit_line', 'debt_consolidation']),
  rate_apr: z.number(),
  min_income: z.number(),
  min_credit_score: z.number(),
  tenure_min_months: z.number(),
  tenure_max_months: z.number(),
  processing_fee_pct: z.number().optional(),
  prepayment_allowed: z.boolean().optional(),
  disbursal_speed: z.string().optional(),
  docs_level: z.string().optional(),
  summary: z.string().optional(),
  faq: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
})

export type Product = z.infer<typeof ProductSchema>

export type ChatMessage = {
  role: 'user' | 'assistant'
  content: string
}