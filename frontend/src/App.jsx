import React, { useEffect, useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  Search,
  ChevronRight,
  Award,
  Truck,
  CreditCard,
  X,
  CheckCircle2,
  Send,
  Layers,
  Menu,
  Building2,
  FileText,
  ArrowLeft,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from './data/catalogData';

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

const HSN_CODES = [
  { code: '4010', desc: 'Conveyor or transmission belts of vulcanised rubber' },
  { code: '8414', desc: 'Air or vacuum pumps, air/gas compressors & fans' },
  { code: '8482', desc: 'Ball or roller bearings' },
  { code: '8501', desc: 'Electric motors and generators' },
  { code: '8535', desc: 'Electrical switching & circuit protection apparatus (>1000V)' },
];

const BRANDS = ['Legris', 'Parker Legris', 'Metal Work', 'AIRpipe', 'Indo-Air Compressor'];

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    product_name: '',
    quantity: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const navigate = (to) => {
    if (to !== path) {
      window.history.pushState({}, '', to);
      setPath(to);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    fetch('/api/categories')
      .then((res) => (res.ok && res.headers.get('content-type')?.includes('application/json') ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setCategories(data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => (res.ok && res.headers.get('content-type')?.includes('application/json') ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setProducts(data);
      })
      .catch(() => {});
  }, []);

  const handleQuoteClick = (productName) => {
    setForm((prev) => ({ ...prev, product_name: productName }));
    setSelectedProduct(null);
    navigate('/contact');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus(null);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setSubmitStatus({ type: 'success', text: data.message || 'Thank you! We will contact you shortly.' });
        setForm({ name: '', company: '', phone: '', email: '', product_name: '', quantity: '', message: '' });
      } else {
        setSubmitStatus({ type: 'error', text: data.error || 'Failed to submit inquiry.' });
      }
    } catch {
      setSubmitStatus({ type: 'error', text: 'Network error. Please call us directly at +91-8047832085.' });
    } finally {
      setSubmitting(false);
    }
  };

  // Determine active route
  const isProductsPage = path === '/products' || path.startsWith('/products/');
  const activeCategorySlug = path.startsWith('/products/') && !path.startsWith('/products/domain/')
    ? path.replace('/products/', '')
    : 'all';
  const activeDomain = path === '/products/domain/metalwork'
    ? 'metalwork'
    : path === '/products/domain/airpipe'
    ? 'airpipe'
    : 'all';
  const activeCategoryObj = categories.find((c) => c.slug === activeCategorySlug);

  const isAirpipeProduct = (p) =>
    p.brand.toLowerCase().includes('airpipe') || p.name.toLowerCase().includes('airpipe') || p.name.toLowerCase().includes('aqua-pipe');

  const metalworkProducts = products.filter((p) => !isAirpipeProduct(p));
  const airpipeProducts = products.filter((p) => isAirpipeProduct(p));

  // Filter products for /products pages
  const filteredProducts = products.filter((p) => {
    const matchesDomain =
      activeDomain === 'all' ||
      (activeDomain === 'airpipe' && isAirpipeProduct(p)) ||
      (activeDomain === 'metalwork' && !isAirpipeProduct(p));
    const matchesCat = activeCategorySlug === 'all' || p.category_slug === activeCategorySlug;
    const matchesBrand = selectedBrand === 'all' || p.brand.toLowerCase().includes(selectedBrand.toLowerCase());
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q);
    return matchesDomain && matchesCat && matchesBrand && matchesSearch;
  });

  const navLinkClass = (target) =>
    `transition-colors cursor-pointer ${
      path === target || (target === '/products' && isProductsPage)
        ? 'text-sky-700 font-bold'
        : 'text-slate-600 hover:text-sky-700'
    }`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Top Corporate Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-5">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              Ganaur, Sonipat, Haryana – 131101
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              Mon – Sat: 09:00 AM – 07:00 PM
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="text-emerald-400 font-medium flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> GSTIN: 06BMFPN8107D1Z9
            </span>
            <a href="tel:+918047832085" className="text-white font-semibold hover:text-sky-400 transition-colors flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-sky-400" /> +91-8047832085
            </a>
          </div>
        </div>
      </div>

      {/* Clean White Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center text-white font-extrabold text-base tracking-tight">
              DR
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900 block leading-none">
                D.R Enterprises
              </span>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                Industrial Pneumatics &amp; Compressors
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <button onClick={() => navigate('/')} className={navLinkClass('/')}>Home</button>
            <button onClick={() => navigate('/products')} className={navLinkClass('/products')}>Products</button>
            <button onClick={() => navigate('/about')} className={navLinkClass('/about')}>About Us</button>
            <button onClick={() => navigate('/contact')} className={navLinkClass('/contact')}>Contact</button>
            <button
              onClick={() => navigate('/contact')}
              className="px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white font-semibold transition-colors shadow-sm"
            >
              Request Quote
            </button>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 text-sm font-medium">
            <button onClick={() => navigate('/')} className="block w-full text-left py-1.5 text-slate-700">Home</button>
            <button onClick={() => navigate('/products')} className="block w-full text-left py-1.5 text-slate-700">Products</button>
            <button onClick={() => navigate('/about')} className="block w-full text-left py-1.5 text-slate-700">About Us</button>
            <button onClick={() => navigate('/contact')} className="block w-full text-left py-1.5 text-sky-700 font-semibold">Request Quote</button>
          </div>
        )}
      </header>

      {/* MAIN CONTENT BY ROUTE */}
      <main className="flex-1">
        {/* ================= HOME PAGE (/) ================= */}
        {path === '/' && (
          <>
            {/* Hero */}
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
                      onClick={() => navigate('/products')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-700 hover:bg-sky-800 text-white font-semibold transition-colors shadow-sm"
                    >
                      Explore All Products <ChevronRight className="w-4 h-4" />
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
                  <h2 className="text-sm font-bold uppercase tracking-wider text-sky-400 mb-5">
                    Corporate Snapshot
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Year Established', value: '2017' },
                      { label: 'Product Catalog', value: `${products.length || 25} Items` },
                      { label: 'Product Lines', value: `${categories.length || 9} Categories` },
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

            {/* Brands Strip */}
            <section className="bg-slate-100 border-b border-slate-200 py-4">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  Brands We Deal In
                </span>
                <div className="flex flex-wrap items-center gap-6 sm:gap-10">
                  {BRANDS.map((brand) => (
                    <span key={brand} className="text-sm font-bold text-slate-700 tracking-wide">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* 2-Domain Interactive Product Showcase (Metal Work & AIRpipe) */}
            <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-sky-700">Our Product Domains</span>
                  <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">Metal Work &amp; AIRpipe Solutions</h2>
                </div>
                <button
                  onClick={() => navigate('/products')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800"
                >
                  View Full Catalog <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Domain 1: Metal Work */}
                <div
                  onClick={() => navigate('/products/domain/metalwork')}
                  className="group cursor-pointer bg-white rounded-2xl border-2 border-slate-200 hover:border-sky-600 hover:shadow-xl p-8 flex flex-col justify-between transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-md">
                        Domain 01 • Pneumatics &amp; Automation
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {metalworkProducts.length} Products
                      </span>
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors">
                      Metal Work &amp; Industrial Pneumatics
                    </h3>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      Complete range of Metal Work Pneumatic Fittings, FRL Units (SYNTESI, SKILLAIR, NEW DEAL), ISO 15552 &amp; Rodless Cylinders, Directional &amp; Solenoid Valves, EB 80 Valve Islands, and Pneumatic Motion Kits.
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-sky-700">
                    <span>Explore Metal Work Products</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Domain 2: AIRpipe */}
                <div
                  onClick={() => navigate('/products/domain/airpipe')}
                  className="group cursor-pointer bg-slate-900 text-white rounded-2xl border-2 border-slate-800 hover:border-sky-500 hover:shadow-xl p-8 flex flex-col justify-between transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-sky-300 bg-sky-950/80 border border-sky-800 px-3 py-1 rounded-md">
                        Domain 02 • Compressed Air Piping
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {airpipeProducts.length} Products
                      </span>
                    </div>
                    <h3 className="text-2xl font-extrabold text-white group-hover:text-sky-400 transition-colors">
                      AIRpipe Aluminium Piping &amp; LP
                    </h3>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                      Patented quick-connect seamless Aluminium Pipeline Network Systems (20 mm – 200 mm), Aqua-Pipe Structural Rehabilitation Liners, and AIRPipe LP point-of-use blow guns, hoses, and couplers.
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-sm font-bold text-sky-400">
                    <span>Explore AIRpipe Products</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </section>

            {/* Why Us */}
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
        )}

        {/* ================= PRODUCTS PAGE (/products or /products/:slug) ================= */}
        {isProductsPage && (
          <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <button
                onClick={() => navigate('/')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-sky-700 mb-3"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
              </button>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    {activeCategoryObj ? activeCategoryObj.name : 'All Industrial Products'}
                  </h1>
                  <p className="mt-1 text-sm text-slate-600">
                    {activeCategoryObj
                      ? activeCategoryObj.description
                      : 'Browse our complete catalog of Metal Work, Legris, AIRpipe, and Indo-Air products.'}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search products..."
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-white border border-slate-300 text-sm focus:outline-none focus:border-sky-600"
                    />
                  </div>
                  <div className="relative">
                    <select
                      value={selectedBrand}
                      onChange={(e) => setSelectedBrand(e.target.value)}
                      className="px-3 py-2 rounded-lg bg-white border border-slate-300 text-sm text-slate-700 focus:outline-none focus:border-sky-600"
                    >
                      <option value="all">All Brands</option>
                      {BRANDS.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Domain Tabs (Metal Work vs AIRpipe) */}
            <div className="flex flex-wrap gap-2 mb-4">
              <button
                onClick={() => navigate('/products')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                  activeDomain === 'all' && activeCategorySlug === 'all'
                    ? 'bg-sky-700 text-white'
                    : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                }`}
              >
                All Domains ({products.length})
              </button>
              <button
                onClick={() => navigate('/products/domain/metalwork')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                  activeDomain === 'metalwork'
                    ? 'bg-sky-700 text-white'
                    : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                }`}
              >
                Metal Work ({metalworkProducts.length})
              </button>
              <button
                onClick={() => navigate('/products/domain/airpipe')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                  activeDomain === 'airpipe'
                    ? 'bg-sky-700 text-white'
                    : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                }`}
              >
                AIRpipe ({airpipeProducts.length})
              </button>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              <button
                onClick={() => navigate('/products')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  activeCategorySlug === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                }`}
              >
                All ({products.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => navigate(`/products/${cat.slug}`)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    activeCategorySlug === cat.slug
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="h-72 rounded-xl bg-white border border-slate-200 p-6 animate-pulse" />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-14 rounded-xl bg-white border border-slate-200">
                <p className="text-slate-500 text-sm">No products matched your filter. Try clearing the search or brand filter.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const specs = typeof product.specs === 'string' ? JSON.parse(product.specs) : product.specs || {};
                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-xl border border-slate-200 hover:border-sky-500 hover:shadow-md p-6 flex flex-col justify-between transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="px-2.5 py-1 rounded bg-sky-50 text-sky-800 text-[11px] font-semibold uppercase tracking-wider">
                            {product.category_name}
                          </span>
                          <span className="text-xs text-slate-500 font-medium">{product.brand}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 leading-snug">{product.name}</h3>
                        {product.subtitle && <p className="text-xs text-slate-500 mt-0.5">{product.subtitle}</p>}
                        <p className="mt-3 text-sm text-slate-600 line-clamp-3 leading-relaxed">{product.description}</p>
                        <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                          {Object.entries(specs).slice(0, 3).map(([k, v]) => (
                            <div key={k} className="flex justify-between text-xs">
                              <span className="text-slate-500">{k}</span>
                              <span className="text-slate-800 font-medium text-right">{v}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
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
                            onClick={() => setSelectedProduct(product)}
                            className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors flex items-center gap-1"
                          >
                            <FileText className="w-3.5 h-3.5" /> Specs
                          </button>
                          <button
                            onClick={() => handleQuoteClick(product.name)}
                            className="px-3.5 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-xs font-semibold text-white transition-colors"
                          >
                            Get Quote
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* ================= ABOUT PAGE (/about) ================= */}
        {path === '/about' && (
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
        )}

        {/* ================= CONTACT PAGE (/contact) ================= */}
        {path === '/contact' && (
          <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-sky-700">Get In Touch</span>
                <h1 className="mt-2 text-3xl font-bold text-slate-900">Request a Wholesale Quote</h1>
                <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                  Reach out to our Manager <strong>Mr. Kumar</strong> for bulk pricing, technical datasheets, or custom pneumatic requirements.
                </p>
              </div>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900">Office &amp; Dispatch</div>
                    <div className="text-slate-600">Ganaur, Sonipat, Haryana – 131101, India</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900">Phone</div>
                    <a href="tel:+918047832085" className="text-sky-700 font-semibold hover:underline">+91-8047832085</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900">Business Hours</div>
                    <div className="text-slate-600">Monday – Saturday: 09:00 AM – 07:00 PM</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900">Shipment Mode</div>
                    <div className="text-slate-600">By Road (Ships from Ganaur)</div>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="lg:col-span-3 rounded-xl bg-white border border-slate-200 p-6 sm:p-8 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
                  <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Rajesh Sharma" className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm focus:outline-none focus:border-sky-600" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Company Name</label>
                  <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="e.g. Apex Engineering" className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm focus:outline-none focus:border-sky-600" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                  <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98XXXXXXXX" className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm focus:outline-none focus:border-sky-600" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@company.com" className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm focus:outline-none focus:border-sky-600" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Product / Category</label>
                  <input type="text" value={form.product_name} onChange={(e) => setForm({ ...form, product_name: e.target.value })} placeholder="e.g. AIRpipe Aluminium Piping" className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm focus:outline-none focus:border-sky-600" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Estimated Quantity</label>
                  <input type="text" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} placeholder="e.g. 100 Meters / 10 Units" className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm focus:outline-none focus:border-sky-600" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Requirement Details *</label>
                <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your specifications, delivery location, or target timeline..." className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-sm focus:outline-none focus:border-sky-600" />
              </div>
              {submitStatus && (
                <div className={`p-3 rounded-lg text-sm ${submitStatus.type === 'success' ? 'bg-emerald-50 border border-emerald-200 text-emerald-800' : 'bg-rose-50 border border-rose-200 text-rose-800'}`}>
                  {submitStatus.text}
                </div>
              )}
              <button type="submit" disabled={submitting} className="w-full py-3 rounded-lg bg-sky-700 hover:bg-sky-800 disabled:opacity-60 text-white font-semibold flex items-center justify-center gap-2 transition-colors">
                <Send className="w-4 h-4" /> {submitting ? 'Submitting...' : 'Send Inquiry'}
              </button>
            </form>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-xs mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} D.R Enterprises, Ganaur, Haryana. All rights reserved.</p>
          <p>GSTIN: 06BMFPN8107D1Z9 • Proprietorship</p>
        </div>
      </footer>

      {/* Product Specifications Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 relative shadow-xl">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>
            <span className="text-xs font-semibold text-sky-700 uppercase tracking-wider">{selectedProduct.category_name}</span>
            <h3 className="text-xl font-bold text-slate-900 mt-1">{selectedProduct.name}</h3>
            {selectedProduct.subtitle && <p className="text-xs text-slate-500 mt-0.5">{selectedProduct.subtitle}</p>}
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">{selectedProduct.description}</p>
            <div className="mt-5 rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-2">
              {Object.entries(typeof selectedProduct.specs === 'string' ? JSON.parse(selectedProduct.specs) : selectedProduct.specs || {}).map(([k, v]) => (
                <div key={k} className="flex justify-between text-xs border-b border-slate-200 pb-1.5 last:border-0 last:pb-0">
                  <span className="text-slate-500">{k}</span>
                  <span className="text-slate-900 font-semibold text-right">{v}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <div>
                <div className="text-lg font-extrabold text-slate-900">
                  {selectedProduct.price}
                  {selectedProduct.unit && selectedProduct.price !== 'Ask Price' && (
                    <span className="text-xs font-normal text-slate-500"> / {selectedProduct.unit}</span>
                  )}
                </div>
                {selectedProduct.moq && <div className="text-xs text-slate-500">MOQ: {selectedProduct.moq}</div>}
              </div>
              <button onClick={() => handleQuoteClick(selectedProduct.name)} className="px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white font-semibold text-sm">
                Request Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
