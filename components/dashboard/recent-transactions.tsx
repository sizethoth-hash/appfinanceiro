import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, formatDate } from '@/lib/format'
import type { Transaction } from '@/types/database'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface RecentTransactionsProps {
  transactions: Transaction[]
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  const recent = transactions.slice(0, 5)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-sm font-medium">Transações Recentes</CardTitle>
        <Link
          href="/transactions"
          className="text-xs text-primary flex items-center gap-1 hover:underline"
        >
          Ver todas
          <ArrowRight className="h-3 w-3" />
        </Link>
      </CardHeader>
      <CardContent>
        {recent.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-6">
            Nenhuma transação no período
          </p>
        ) : (
          <ul className="space-y-3">
            {recent.map((t) => (
              <li key={t.id} className="flex items-center justify-between gap-3">
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-medium truncate">{t.description}</span>
                  <span className="text-xs text-muted-foreground">
                    {t.category} · {formatDate(t.date)}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge
                    variant={t.type === 'income' ? 'default' : 'destructive'}
                    className="text-xs hidden sm:inline-flex"
                  >
                    {t.type === 'income' ? 'Receita' : 'Despesa'}
                  </Badge>
                  <span
                    className={`text-sm font-semibold ${
                      t.type === 'income' ? 'text-emerald-600' : 'text-red-600'
                    }`}
                  >
                    {t.type === 'income' ? '+' : '-'}
                    {formatCurrency(t.amount)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
