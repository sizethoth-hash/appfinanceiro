import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { TransactionList } from '@/components/transactions/transaction-list'
import { TransactionFilters } from '@/components/transactions/transaction-filters'
import { MonthFilter } from '@/components/dashboard/month-filter'
import { Card, CardContent } from '@/components/ui/card'
import type { Transaction } from '@/types/database'

export const metadata = { title: 'Transações — FinanceApp' }

export default async function TransactionsPage({
  searchParams,
}: {
  searchParams: Promise<{
    month?: string
    year?: string
    category?: string
    search?: string
  }>
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const params = await searchParams
  const now = new Date()
  const month = parseInt(params.month ?? String(now.getMonth() + 1))
  const year = parseInt(params.year ?? String(now.getFullYear()))
  const category = params.category ?? ''
  const search = params.search ?? ''

  const startDate = `${year}-${String(month).padStart(2, '0')}-01`
  const lastDay = new Date(year, month, 0).getDate()
  const endDate = `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`

  let query = supabase
    .from('transactions')
    .select('*')
    .gte('date', startDate)
    .lte('date', endDate)
    .order('date', { ascending: false })

  if (category) query = query.eq('category', category)
  if (search) query = query.ilike('description', `%${search}%`)

  const { data: transactions } = await query

  const txList = (transactions ?? []) as Transaction[]

  return (
    <div className="space-y-5 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Transações</h1>
          <p className="text-sm text-muted-foreground">
            Gerencie suas receitas e despesas
          </p>
        </div>
        <MonthFilter month={month} year={year} />
      </div>

      <Card>
        <CardContent className="pt-5">
          <TransactionFilters transactions={txList} month={month} year={year} />
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-5">
          <TransactionList transactions={txList} />
        </CardContent>
      </Card>
    </div>
  )
}
