import { LoginForm } from '@/components/auth/login-form'
import Link from 'next/link'

export const metadata = { title: 'Entrar — FinanceApp' }

export default function LoginPage() {
  return (
    <div className="bg-card rounded-2xl border border-border shadow-sm p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Bem-vindo de volta</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Entre com sua conta para acessar o dashboard
        </p>
      </div>
      <LoginForm />
      <p className="text-sm text-center text-muted-foreground mt-6">
        Não tem uma conta?{' '}
        <Link href="/register" className="text-primary font-medium hover:underline">
          Criar conta
        </Link>
      </p>
    </div>
  )
}
