import Link from 'next/link'
import { Wallet } from 'lucide-react'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-accent/20 to-background p-4">
      <Link href="/" className="flex items-center gap-2 mb-8">
        <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center shadow-sm">
          <Wallet className="h-5 w-5 text-primary-foreground" />
        </div>
        <span className="font-bold text-xl tracking-tight">FinanceApp</span>
      </Link>
      <div className="w-full max-w-sm">{children}</div>
    </div>
  )
}
