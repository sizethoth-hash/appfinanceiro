'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { Category, TransactionType } from '@/types/database'

type ActionResult = { error: string } | { success: true }

function parseAmount(raw: string): number {
  return parseFloat(raw.trim().replace(',', '.'))
}

export async function createTransaction(
  prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Não autorizado.' }

  const { error } = await supabase.from('transactions').insert({
    user_id: user.id,
    description: formData.get('description') as string,
    amount: parseAmount(formData.get('amount') as string),
    date: formData.get('date') as string,
    type: formData.get('type') as TransactionType,
    category: formData.get('category') as Category,
  })

  if (error) return { error: error.message }

  revalidatePath('/dashboard')
  revalidatePath('/transactions')
  return { success: true }
}

export async function updateTransaction(
  id: string,
  prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Não autorizado.' }

  const { error } = await supabase
    .from('transactions')
    .update({
      description: formData.get('description') as string,
      amount: parseAmount(formData.get('amount') as string),
      date: formData.get('date') as string,
      type: formData.get('type') as TransactionType,
      category: formData.get('category') as Category,
    })
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) return { error: error.message }

  revalidatePath('/dashboard')
  revalidatePath('/transactions')
  return { success: true }
}

export async function deleteTransaction(id: string): Promise<ActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Não autorizado.' }

  const { error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) return { error: error.message }

  revalidatePath('/dashboard')
  revalidatePath('/transactions')
  return { success: true }
}
