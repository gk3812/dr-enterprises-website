import React from 'react';
import { FileText, Gauge, Wrench, Cylinder, Wind, Cog } from 'lucide-react';

function getProductVisual(categorySlug) {
  switch (categorySlug) {
    case 'air-pipe':
    case 'polyurethane-pipe':
      return { icon: Wind, bg: 'from-sky-50 to-slate-100', color: 'text-sky-700' };
    case 'frl-unit':
      return { icon: Gauge, bg: 'from-indigo-50 to-slate-100', color: 'text-indigo-700' };
    case 'pneumatic-cylinder':
      return { icon: Cylinder, bg: 'from-cyan-50 to-slate-100', color: 'text-cyan-700' };
    case 'valves':
      return { icon: Cog, bg: 'from-amber-50 to-slate-100', color: 'text-amber-700' };
    default:
      return { icon: Wrench, bg: 'from-slate-100 to-slate-200', color: 'text-slate-700' };
  }
}

export default function ProductCard({ product, onViewSpecs, onGetQuote }) {
  const specs = typeof product.specs === 'string' ? JSON.parse(product.specs) : product.specs || {};
  const visual = getProductVisual(product.category_slug);
  const Icon = visual.icon;

  return (
    <div className="bg-white rounded-xl border border-slate-200 hover:border-sky-500 hover:shadow-md overflow-hidden flex flex-col justify-between transition-all">
      <div>
        <div className={`h-44 bg-gradient-to-br ${visual.bg} border-b border-slate-200 flex items-center justify-center relative overflow-hidden`}>
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} className="w-full h-full object-contain bg-white p-3" loading="lazy" />
          ) : (
            <div className="flex flex-col items-center gap-1.5">
              <Icon className={`w-10 h-10 ${visual.color}`} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                {product.brand}
              </span>
            </div>
          )}
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-white/90 text-sky-800 text-[11px] font-semibold uppercase tracking-wider shadow-sm">
            {product.category_name}
          </span>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-bold text-slate-900 leading-snug">{product.name}</h3>
        {product.subtitle && <p className="text-xs text-slate-500 mt-0.5">{product.subtitle}</p>}
        <p className="mt-3 text-sm text-slate-600 line-clamp-3 leading-relaxed">{product.description}</p>
        <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
          {Object.entries(specs)
            .slice(0, 3)
            .map(([k, v]) => (
              <div key={k} className="flex justify-between text-xs">
                <span className="text-slate-500">{k}</span>
                <span className="text-slate-800 font-medium text-right">{v}</span>
              </div>
            ))}
        </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <div>
          <div className="text-lg font-extrabold text-slate-900">
            {product.price}
            {product.unit && product.price !== 'Ask Price' && (
              <span className="text-xs font-normal text-slate-500"> / {product.unit}</span>
            )}
          </div>
          {product.moq && <div className="text-[11px] text-slate-500">MOQ: {product.moq}</div>}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onViewSpecs(product)}
            className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors flex items-center gap-1"
          >
            <FileText className="w-3.5 h-3.5" /> Specs
          </button>
          <button
            onClick={() => onGetQuote(product.name)}
            className="px-3.5 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-xs font-semibold text-white transition-colors"
          >
            Get Quote
          </button>
        </div>
      </div>
    </div>
  );
}
