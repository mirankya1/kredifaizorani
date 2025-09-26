import Calculator from '@/components/Calculator'

export default function Page() {
  return (
    <main className="container">
      <header className="mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight">Faiz & Kredi Hesaplayıcı <span className="text-cyan-300">— SaaS MVP</span></h1>
        <p className="text-slate-400">Aylık taksit, toplam maliyet ve APR — BSMV/KKDF dahil. Ücretsiz demo.</p>
      </header>
      <Calculator />
      <footer className="mt-6 text-xs text-slate-400">
        Hukuki not: Bu bir bilgi amaçlı hesaplayıcıdır; nihai fiyat bankanızın koşullarına göre değişebilir.
      </footer>
    </main>
  )
}
