import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency } from '@/lib/format'
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import type { TransactionSummary } from '@/types/database'

interface SummaryCardsProps {
  summary: TransactionSummary
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const { totalIncome, totalExpense, balance } = summary

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Receitas
          </CardTitle>
          <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center">
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-emerald-600">
            {formatCurrency(totalIncome)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">Total no período</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Despesas
          </CardTitle>
          <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center">
            <TrendingDown className="h-4 w-4 text-red-600" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-red-600">
            {formatCurrency(totalExpense)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">Total no período</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Saldo
          </CardTitle>
          <div
            className={`h-8 w-8 rounded-full flex items-center justify-center ${
              balance >= 0 ? 'bg-primary/10' : 'bg-red-100'
            }`}
          >
            <Wallet className={`h-4 w-4 ${balance >= 0 ? 'text-primary' : 'text-red-600'}`} />
          </div>
        </CardHeader>
        <CardContent>
          <p
            className={`text-2xl font-bold ${
              balance >= 0 ? 'text-primary' : 'text-red-600'
            }`}
          >
            {formatCurrency(balance)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">Receitas − Despesas</p>
        </CardContent>
      </Card>
    </div>
  )
}
