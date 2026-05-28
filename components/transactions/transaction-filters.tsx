'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { CATEGORIES } from '@/types/database'
import type { Transaction } from '@/types/database'
import { formatCurrency } from '@/lib/format'
import { Download, Search, X } from 'lucide-react'
import { useCallback, useTransition } from 'react'
import { toast } from 'sonner'

interface TransactionFiltersProps {
  transactions: Transaction[]
  month: number
  year: number
}

export function TransactionFilters({
  transactions,
  month,
  year,
}: TransactionFiltersProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [, startTransition] = useTransition()

  const category = searchParams.get('category') ?? ''
  const search = searchParams.get('search') ?? ''

  const updateParams = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString())
      Object.entries(updates).forEach(([key, value]) => {
        if (value) params.set(key, value)
        else params.delete(key)
      })
      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`)
      })
    },
    [pathname, router, searchParams]
  )

  function clearFilters() {
    router.push(`${pathname}?month=${month}&year=${year}`)
  }

  function exportCSV() {
    if (transactions.length === 0) {
      toast.error('Nenhuma transação para exportar.')
      return
    }

    const headers = ['Data', 'Descrição', 'Categoria', 'Tipo', 'Valor (R$)']
    const rows = transactions.map((t) => [
      t.date,
      `"${t.description.replace(/"/g, '""')}"`,
      t.category,
      t.type === 'income' ? 'Receita' : 'Despesa',
      t.amount.toFixed(2).replace('.', ','),
    ])

    const csvContent = [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n')
    const BOM = '﻿'
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `transacoes-${year}-${String(month).padStart(2, '0')}.csv`
    link.click()
    URL.revokeObjectURL(url)
    toast.success(`${transactions.length} transações exportadas.`)
  }

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0)
  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0)

  const hasActiveFilters = category || search

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar descrição..."
            className="pl-9 h-9"
            value={search}
            onChange={(e) => updateParams({ search: e.target.value })}
          />
        </div>

        <Select
          value={category || 'all'}
          onValueChange={(v) => updateParams({ category: !v || v === 'all' ? '' : v })}
        >
          <SelectTrigger className="w-[160px] h-9">
            <SelectValue placeholder="Categoria" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as categorias</SelectItem>
            {CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button variant="ghost" size="sm" className="h-9" onClick={clearFilters}>
            <X className="h-3.5 w-3.5 mr-1" />
            Limpar
          </Button>
        )}

        <Button variant="outline" size="sm" className="h-9 ml-auto" onClick={exportCSV}>
          <Download className="h-4 w-4 mr-2" />
          Exportar CSV
        </Button>
      </div>

      <div className="flex gap-4 text-sm text-muted-foreground">
        <span>
          {transactions.length} transaç{transactions.length !== 1 ? 'ões' : 'ão'}
        </span>
        <span className="text-emerald-600 font-medium">
          +{formatCurrency(totalIncome)}
        </span>
        <span className="text-red-600 font-medium">
          -{formatCurrency(totalExpense)}
        </span>
      </div>
    </div>
  )
}
