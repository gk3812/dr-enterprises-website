import React from 'react';
import { Layers } from 'lucide-react';

const HSN_CODES = [
  { code: '4010', desc: 'Conveyor or transmission belts of vulcanised rubber' },
  { code: '8414', desc: 'Air or vacuum pumps, air/gas compressors & fans' },
  { code: '8482', desc: 'Ball or roller bearings' },
  { code: '8501', desc: 'Electric motors and generators' },
  { code: '8535', desc: 'Electrical switching & circuit protection apparatus (>1000V)' },
];

export default function AboutPage() {
  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-sky-700">Company Profile</span>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Trusted Wholesale Partner Since 2017</h1>
          <p className="mt-4 text-slate-600 text-base leading-relaxed">
            Established in 2017, D.R Enterprises is a leading wholesale trader and distributor of Air Pipes, Polyurethane Pipes, Screw &amp; Reciprocating Air Compressors, FRL Units, and Industrial Valves. Under the administration of our guide <strong>Mr. Rohit Kumar</strong> and CEO <strong>Nirmala</strong>, we serve industrial clients with precision-tested components.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { label: 'Legal Status', value: 'Proprietorship' },
              { label: 'GST Number', value: '06BMFPN8107D1Z9' },
              { label: 'Banker', value: 'Bank of Baroda' },
              { label: 'Payment Modes', value: 'Cash, Cheque, Online, DD' },
            ].map((item) => (
              <div key={item.label} className="p-4 rounded-lg bg-white border border-slate-200">
                <div className="text-[11px] text-slate-500 uppercase font-medium">{item.label}</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-5">
            <Layers className="w-5 h-5 text-sky-700" />
            <h2 className="text-lg font-bold text-slate-900">HSN Codes We Deal In</h2>
          </div>
          <div className="space-y-2.5">
            {HSN_CODES.map((hsn) => (
              <div key={hsn.code} className="flex items-start gap-4 p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="px-2.5 py-1 rounded bg-sky-50 text-sky-800 font-mono text-xs font-bold shrink-0">
                  {hsn.code}
                </span>
                <span className="text-sm text-slate-700">{hsn.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
