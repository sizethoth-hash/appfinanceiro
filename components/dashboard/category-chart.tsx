'use client'

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency } from '@/lib/format'
import type { Transaction } from '@/types/database'

const EXPENSE_COLORS = [
  '#ef4444',
  '#f97316',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#a78bfa',
  '#fb923c',
  '#e879f9',
  '#6b7280',
]

const INCOME_COLORS = [
  '#3b82f6',
  '#10b981',
  '#06b6d4',
  '#22c55e',
  '#0ea5e9',
  '#6366f1',
  '#14b8a6',
  '#84cc16',
  '#60a5fa',
]

interface CategoryChartProps {
  transactions: Transaction[]
  type?: 'expense' | 'income' | 'all'
}

export function CategoryChart({ transactions, type = 'expense' }: CategoryChartProps) {
  const filtered = type === 'all' ? transactions : transactions.filter((t) => t.type === type)

  const categoryTotals = filtered.reduce<Record<string, number>>((acc, t) => {
    acc[t.category] = (acc[t.category] ?? 0) + t.amount
    return acc
  }, {})

  const data = Object.entries(categoryTotals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            {type === 'expense' ? 'Despesas por Categoria' : 'Receitas por Categoria'}
          </CardTitle>
        </CardHeader>
        <CardContent className="h-[240px] flex items-center justify-center">
          <p className="text-sm text-muted-foreground">Sem dados no período</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">
          {type === 'expense' ? 'Despesas por Categoria' : 'Receitas por Categoria'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((_, index) => {
                const palette = type === 'income' ? INCOME_COLORS : EXPENSE_COLORS
                return <Cell key={index} fill={palette[index % palette.length]} />
              })}
            </Pie>
            <Tooltip
              formatter={(value) => [formatCurrency(Number(value)), 'Total']}
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid var(--border)',
                fontSize: '12px',
              }}
            />
            <Legend
              formatter={(value) => (
                <span className="text-xs text-foreground">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
