import { RegisterForm } from '@/components/auth/register-form'
import Link from 'next/link'

export const metadata = { title: 'Criar conta — FinanceApp' }

export default function RegisterPage() {
  return (
    <div className="bg-card rounded-2xl border border-border shadow-sm p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Criar sua conta</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Comece a controlar suas finanças gratuitamente
        </p>
      </div>
      <RegisterForm />
      <p className="text-sm text-center text-muted-foreground mt-6">
        Já tem uma conta?{' '}
        <Link href="/login" className="text-primary font-medium hover:underline">
          Entrar
        </Link>
      </p>
    </div>
  )
}
