export type CalcInput = {
  principal: number; // TL
  months: number;   // vade
  monthlyRatePct: number; // % nominal
  bsmvPct: number; // %
  kkdfPct: number; // %
};

export type Row = { month: number; payment: number; interest: number; tax: number; principalPaid: number; balance: number; };

export type CalcResult = {
  payment: number; // monthly PMT (incl tax)
  totalInterest: number;
  totalTax: number;
  totalPay: number;
  effMonthly: number; // decimal (e.g. 0.0325)
  effYearly: number;  // decimal
  schedulePreview: Row[]; // first 12 rows
};

export function calcLoan(i: CalcInput): CalcResult {
  const P = Math.max(0, i.principal);
  const n = Math.max(1, Math.floor(i.months));
  const r = Math.max(0, i.monthlyRatePct) / 100; // nominal monthly
  const taxRate = Math.max(0, i.bsmvPct)/100 + Math.max(0, i.kkdfPct)/100;

  const rEff = r * (1 + taxRate);
  const pmt = rEff === 0 ? P / n : P * rEff * Math.pow(1 + rEff, n) / (Math.pow(1 + rEff, n) - 1);

  let bal = P;
  let tInt = 0, tTax = 0;
  const preview: Row[] = [];

  for (let m=1; m<=n; m++) {
    const interest = bal * r;
    const tax = interest * taxRate;
    let principalPaid = pmt - interest - tax;
    if (m === n) principalPaid = bal; // close remaining
    bal = Math.max(0, bal - principalPaid);
    tInt += interest;
    tTax += tax;
    if (m <= 12) preview.push({ month: m, payment: pmt, interest, tax, principalPaid, balance: bal });
    if (bal <= 0) break;
  }

  const totalPay = P + tInt + tTax;
  const effMonthly = rEff;
  const effYearly = Math.pow(1 + effMonthly, 12) - 1;

  return { payment: pmt, totalInterest: tInt, totalTax: tTax, totalPay, effMonthly, effYearly, schedulePreview: preview };
}

export function formatTRY(n: number): string {
  return n.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 2 });
}

export function formatPct(d: number): string {
  return (d*100).toFixed(2) + '%';
}
