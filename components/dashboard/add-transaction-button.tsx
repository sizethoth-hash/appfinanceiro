'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { TransactionForm } from '@/components/transactions/transaction-form'
import { Plus } from 'lucide-react'

export function AddTransactionButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>
        <Plus className="h-4 w-4 mr-1.5" />
        Nova transação
      </Button>
      <TransactionForm open={open} onOpenChange={setOpen} />
    </>
  )
}
