'use client'

import { useMemo, useState } from 'react'
import { calcLoan, formatTRY, formatPct } from '@/lib/calc'
import clsx from 'clsx'

const presetByType: Record<string, { bsmv: number, kkdf: number }> = {
  custom: { bsmv: 5, kkdf: 15 },
  ihtiyac: { bsmv: 5, kkdf: 15 },
  konut: { bsmv: 0, kkdf: 0 },
  ticari: { bsmv: 5, kkdf: 0 },
}

export default function Calculator() {
  const [amount, setAmount] = useState(250_000)
  const [months, setMonths] = useState(36)
  const [rate, setRate] = useState(3.25) // % monthly
  const [loanType, setLoanType] = useState<'custom'|'ihtiyac'|'konut'|'ticari'>('custom')
  const [bsmv, setBsmv] = useState(5)
  const [kkdf, setKkdf] = useState(15)

  function onTypeChange(v: 'custom'|'ihtiyac'|'konut'|'ticari'){
    setLoanType(v)
    const p = presetByType[v]
    setBsmv(p.bsmv)
    setKkdf(p.kkdf)
  }

  const res = useMemo(()=> calcLoan({
    principal: amount, months, monthlyRatePct: rate, bsmvPct: bsmv, kkdfPct: kkdf
  }), [amount, months, rate, bsmv, kkdf])

  return (
    <div className="grid md:grid-cols-5 gap-4">
      <div className="card p-4 md:col-span-2">
        <h2 className="text-slate-200 font-semibold mb-3">Girdiler</h2>
        <div className="space-y-3 text-sm">
          <div>
            <label className="block text-slate-400">Kredi Tutarı (₺)</label>
            <input className="w-full mt-1 rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none"
                   type="number" min={0} step="0.01"
                   value={amount} onChange={e=>setAmount(Number(e.target.value||0))}/>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400">Vade (Ay)</label>
              <input className="w-full mt-1 rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none"
                     type="number" min={1} step="1"
                     value={months} onChange={e=>setMonths(Number(e.target.value||1))}/>
            </div>
            <div>
              <label className="block text-slate-400">Aylık Nominal Faiz (%)</label>
              <input className="w-full mt-1 rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none"
                     type="number" min={0} step="0.0001"
                     value={rate} onChange={e=>setRate(Number(e.target.value||0))}/>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400">Kredi Türü</label>
              <select className="w-full mt-1 rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none"
                      value={loanType} onChange={e=>onTypeChange(e.target.value as any)}>
                <option value="custom">Özel (BSMV/KKDF seç)</option>
                <option value="ihtiyac">İhtiyaç (BSMV 5, KKDF 15)</option>
                <option value="konut">Konut (BSMV 0, KKDF 0)</option>
                <option value="ticari">Ticari (BSMV 5, KKDF 0)</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400">BSMV (%)</label>
                <input className="w-full mt-1 rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none"
                       type="number" min={0} step="0.01"
                       value={bsmv} onChange={e=>setBsmv(Number(e.target.value||0))}/>
              </div>
              <div>
                <label className="block text-slate-400">KKDF (%)</label>
                <input className="w-full mt-1 rounded-xl bg-white/5 border border-white/10 px-3 py-2 outline-none"
                       type="number" min={0} step="0.01"
                       value={kkdf} onChange={e=>setKkdf(Number(e.target.value||0))}/>
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-400">Vergiler faiz tutarı üzerinden uygulanır. Son taksitte bakiye kapanacak şekilde yuvarlanır.</p>
        </div>
      </div>

      <div className="card p-4 md:col-span-3">
        <h2 className="text-slate-200 font-semibold mb-3">Özet</h2>
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-slate-400">Aylık Taksit</div>
            <div className="text-lg font-semibold">{formatTRY(res.payment)}</div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-slate-400">Toplam Faiz</div>
            <div className="text-lg font-semibold">{formatTRY(res.totalInterest)}</div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-slate-400">Toplam Vergi</div>
            <div className="text-lg font-semibold">{formatTRY(res.totalTax)}</div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-slate-400">Toplam Geri Ödeme</div>
            <div className="text-lg font-semibold">{formatTRY(res.totalPay)}</div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-slate-400">Efektif Aylık</div>
            <div className="text-lg font-semibold">{res.effMonthly.toLocaleString('tr-TR', {style:'percent', minimumFractionDigits:2})}</div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-slate-400">Efektif Yıllık (APR)</div>
            <div className="text-lg font-semibold">{res.effYearly.toLocaleString('tr-TR', {style:'percent', minimumFractionDigits:2})}</div>
          </div>
        </div>

        <h3 className="mt-5 mb-2 text-slate-200 font-semibold">Amortisman (İlk 12 Ay)</h3>
        <div className="overflow-auto max-h-80 rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-white/5 sticky top-0">
              <tr>
                <th className="text-left p-2">Ay</th>
                <th className="text-right p-2">Taksit</th>
                <th className="text-right p-2">Faiz</th>
                <th className="text-right p-2">Vergi</th>
                <th className="text-right p-2">Anapara</th>
                <th className="text-right p-2">Kalan</th>
              </tr>
            </thead>
            <tbody>
              {res.schedulePreview.map(r => (
                <tr key={r.month} className="border-b border-white/10">
                  <td className="p-2">{r.month}</td>
                  <td className="p-2 text-right">{formatTRY(r.payment)}</td>
                  <td className="p-2 text-right">{formatTRY(r.interest)}</td>
                  <td className="p-2 text-right">{formatTRY(r.tax)}</td>
                  <td className="p-2 text-right">{formatTRY(r.principalPaid)}</td>
                  <td className="p-2 text-right">{formatTRY(r.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
