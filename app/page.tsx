import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ThemeToggle } from '@/components/theme-toggle'
import {
  BarChart3,
  Shield,
  TrendingUp,
  Download,
  PieChart,
  Wallet,
} from 'lucide-react'

const features = [
  {
    icon: BarChart3,
    title: 'Dashboard Visual',
    description:
      'Acompanhe receitas, despesas e saldo em um painel moderno com gráficos intuitivos.',
  },
  {
    icon: PieChart,
    title: 'Gráfico por Categoria',
    description:
      'Visualize como seu dinheiro é distribuído entre categorias como alimentação, transporte e lazer.',
  },
  {
    icon: TrendingUp,
    title: 'Filtros Mensais',
    description:
      'Filtre suas transações por mês, ano e categoria para análises precisas.',
  },
  {
    icon: Download,
    title: 'Exportar CSV',
    description:
      'Exporte suas transações filtradas em formato CSV para análises externas.',
  },
  {
    icon: Shield,
    title: 'Dados Seguros',
    description:
      'Autenticação segura com Supabase. Cada usuário acessa apenas seus próprios dados.',
  },
  {
    icon: Wallet,
    title: 'CRUD Completo',
    description:
      'Cadastre, edite e exclua receitas e despesas com facilidade em poucos cliques.',
  },
]

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Wallet className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg tracking-tight">FinanceApp</span>
          </div>
          <nav className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}
            >
              Entrar
            </Link>
            <Link
              href="/register"
              className={cn(buttonVariants({ size: 'sm' }))}
            >
              Começar grátis
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-24 bg-gradient-to-b from-accent/30 to-background">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
          <TrendingUp className="h-3.5 w-3.5" />
          Controle financeiro simples e eficiente
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground max-w-3xl leading-tight mb-6">
          Suas finanças sob{' '}
          <span className="text-primary">controle total</span>
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
          Registre receitas e despesas, visualize seu saldo no dashboard e tome decisões
          financeiras mais inteligentes. Simples, seguro e visual.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/register"
            className={cn(buttonVariants({ size: 'lg' }), 'px-8')}
          >
            Criar conta grátis
          </Link>
          <Link
            href="/login"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'px-8')}
          >
            Já tenho uma conta
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Tudo que você precisa em um só lugar
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Uma plataforma completa para você organizar seu dinheiro sem complicação.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-card p-6 hover:shadow-md transition-shadow"
              >
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-base mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Pronto para começar?</h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Crie sua conta gratuitamente e comece a controlar suas finanças hoje mesmo.
          </p>
          <Link
            href="/register"
            className={cn(
              buttonVariants({ variant: 'secondary', size: 'lg' }),
              'font-semibold px-8'
            )}
          >
            Criar minha conta
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 px-4 border-t border-border text-center text-sm text-muted-foreground">
        <p>
          &copy; {new Date().getFullYear()} FinanceApp. Desenvolvido com Next.js e Supabase.
        </p>
      </footer>
    </div>
  )
}
