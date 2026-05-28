'use client'

import { useActionState } from 'react'
import { register } from '@/app/actions/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AlertCircle, Loader2, MailCheck } from 'lucide-react'
import Link from 'next/link'

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(register, null)

  // Tela de confirmação de e-mail
  if (state?.needsVerification) {
    return (
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <MailCheck className="h-8 w-8 text-primary" />
          </div>
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-semibold">Confirme seu e-mail</h2>
          <p className="text-sm text-muted-foreground">
            Enviamos um link de confirmação para:
          </p>
          <p className="text-sm font-medium text-foreground break-all">
            {state.email}
          </p>
        </div>
        <div className="bg-muted rounded-lg p-4 text-sm text-muted-foreground text-left space-y-2">
          <p>📬 <strong>Próximo passo:</strong></p>
          <ol className="list-decimal list-inside space-y-1 ml-1">
            <li>Abra sua caixa de entrada</li>
            <li>Procure o e-mail do <strong>FinanceApp</strong></li>
            <li>Clique em <strong>"Confirmar e-mail"</strong></li>
            <li>Volte aqui para entrar na sua conta</li>
          </ol>
        </div>
        <p className="text-xs text-muted-foreground">
          Não recebeu? Verifique a pasta de spam.
        </p>
        <Link
          href="/login"
          className="block text-sm text-primary font-medium hover:underline"
        >
          Já confirmei → Ir para o login
        </Link>
      </div>
    )
  }

  return (
    <form action={formAction} className="space-y-4">
      {state && 'error' in state && (
        <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 rounded-lg p-3">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{state.error}</span>
        </div>
      )}
      <div className="space-y-1.5">
        <Label htmlFor="email">E-mail</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="seu@email.com"
          required
          autoComplete="email"
          disabled={isPending}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="password">Senha</Label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="Mínimo 6 caracteres"
          required
          autoComplete="new-password"
          disabled={isPending}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="confirmPassword">Confirmar senha</Label>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          placeholder="••••••••"
          required
          autoComplete="new-password"
          disabled={isPending}
        />
      </div>
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {isPending ? 'Criando conta...' : 'Criar conta'}
      </Button>
    </form>
  )
}
