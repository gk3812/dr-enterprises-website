import React from 'react';
import { Phone, ChevronRight, Building2, ArrowRight, Award, ShieldCheck, CheckCircle2, CreditCard } from 'lucide-react';

const WHY_US = [
  {
    title: 'Competent Professionals',
    desc: 'Experienced team led by Mr. Rohit Kumar ensuring technical accuracy for every industrial order.',
    icon: Award,
  },
  {
    title: 'Global Quality Standards',
    desc: 'Authorized wholesale dealer for Legris, Parker Legris, Metal Work, AIRpipe, and Indo-Air Compressors.',
    icon: ShieldCheck,
  },
  {
    title: 'Transparent Dealings',
    desc: 'Verified GST (06BMFPN8107D1Z9), clear pricing, and honest wholesale terms.',
    icon: CheckCircle2,
  },
  {
    title: 'Budget-Friendly Rates',
    desc: 'Competitive wholesale pricing with flexible payment modes and reliable road dispatch.',
    icon: CreditCard,
  },
];

const BRANDS = ['Legris', 'Parker Legris', 'Metal Work', 'AIRpipe', 'Indo-Air Compressor'];

export default function HomePage({ navigate, categories, products, metalworkCount, airpipeCount }) {
  return (
    <>
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold mb-5">
              <Building2 className="w-3.5 h-3.5" />
              Established 2017 • Authorized Wholesale Distributor
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              Precision Pneumatic Systems &amp; Industrial Air Solutions
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              D.R Enterprises is a trusted wholesale trader and distributor of Metal Work Pneumatics, AIRpipe Aluminium Piping, Legris Fittings, FRL Units, and Oil-Free High Pressure Compressors.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => navigate('/metalwork')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-700 hover:bg-sky-800 text-white font-semibold transition-colors shadow-sm"
              >
                Explore Metal Work <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/airpipe')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-colors shadow-sm"
              >
                Explore AIRpipe <ChevronRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+918047832085"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-sky-700" /> +91-8047832085
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-lg">
            <h2 className="text-sm font-bold uppercase tracking-wider text-sky-400 mb-5">Corporate Snapshot</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Year Established', value: '2017' },
                { label: 'Product Catalog', value: `${products.length} Items` },
                { label: 'Product Lines', value: `${categories.length} Categories` },
                { label: 'Dispatch Mode', value: 'By Road (Pan-India)' },
              ].map((stat) => (
                <div key={stat.label} className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80">
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider">{stat.label}</div>
                  <div className="mt-1 text-base font-bold text-white">{stat.value}</div>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
              <span>Authorized Brands:</span>
              <span className="font-semibold text-white">Legris • Metal Work • AIRpipe</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Brands We Deal In</span>
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            {BRANDS.map((brand) => (
              <span key={brand} className="text-sm font-bold text-slate-700 tracking-wide">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-700">Our Product Domains</span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">Metal Work &amp; AIRpipe Solutions</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            onClick={() => navigate('/metalwork')}
            className="group cursor-pointer bg-white rounded-2xl border-2 border-slate-200 hover:border-sky-600 hover:shadow-xl p-8 flex flex-col justify-between transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-md">
                  Domain 01 • Pneumatics &amp; Automation
                </span>
                <span className="text-xs font-semibold text-slate-500">{metalworkCount} Products</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors">
                Metal Work &amp; Industrial Pneumatics
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Complete range of Metal Work Pneumatic Fittings, FRL Units (SYNTESI, SKILLAIR, NEW DEAL), ISO 15552 &amp; Rodless Cylinders, Directional &amp; Solenoid Valves, EB 80 Valve Islands, and Pneumatic Motion Kits.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-sky-700">
              <span>Open Metal Work Page</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          <div
            onClick={() => navigate('/airpipe')}
            className="group cursor-pointer bg-slate-900 text-white rounded-2xl border-2 border-slate-800 hover:border-sky-500 hover:shadow-xl p-8 flex flex-col justify-between transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-300 bg-sky-950/80 border border-sky-800 px-3 py-1 rounded-md">
                  Domain 02 • Compressed Air Piping
                </span>
                <span className="text-xs font-semibold text-slate-400">{airpipeCount} Products</span>
              </div>
              <h3 className="text-2xl font-extrabold text-white group-hover:text-sky-400 transition-colors">
                AIRpipe Aluminium Piping &amp; LP
              </h3>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                Patented quick-connect seamless Aluminium Pipeline Network Systems (20 mm – 200 mm), Aqua-Pipe Structural Rehabilitation Liners, and AIRPipe LP point-of-use blow guns, hoses, and couplers.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-sm font-bold text-sky-400">
              <span>Open AIRpipe Page</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Why Choose D.R Enterprises?</h2>
            <p className="mt-2 text-sm text-slate-600">
              Built on a client-centric approach, global quality standards, and reliable wholesale fulfillment.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_US.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-6 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-700 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
