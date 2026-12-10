import React, { useEffect, useState } from 'react';
import { Phone, MapPin, Clock, ShieldCheck, ChevronRight, X, Menu } from 'lucide-react';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from './data/catalogData';
import HomePage from './pages/HomePage';
import DomainProductsPage from './pages/DomainProductsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);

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
    setProductsMenuOpen(false);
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

    fetch('/api/products')
      .then((res) => (res.ok && res.headers.get('content-type')?.includes('application/json') ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setProducts(data);
      })
      .catch(() => {});
  }, []);

  const isAirpipeProduct = (p) =>
    p.brand.toLowerCase().includes('airpipe') ||
    p.name.toLowerCase().includes('airpipe') ||
    p.name.toLowerCase().includes('aqua-pipe');

  const metalworkProducts = products.filter((p) => !isAirpipeProduct(p));
  const airpipeProducts = products.filter((p) => isAirpipeProduct(p));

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

  const navLinkClass = (target) =>
    `transition-colors cursor-pointer ${
      path === target || (target === '/products' && (path === '/metalwork' || path === '/airpipe'))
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

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center text-white font-extrabold text-base tracking-tight">
              DR
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900 block leading-none">D.R Enterprises</span>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                Industrial Pneumatics &amp; Compressors
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <button onClick={() => navigate('/')} className={navLinkClass('/')}>Home</button>
            <div
              className="relative"
              onMouseEnter={() => setProductsMenuOpen(true)}
              onMouseLeave={() => setProductsMenuOpen(false)}
            >
              <button
                onClick={() => setProductsMenuOpen(!productsMenuOpen)}
                className={`${navLinkClass('/products')} inline-flex items-center gap-1 py-2`}
              >
                Products <ChevronRight className={`w-3.5 h-3.5 transition-transform ${productsMenuOpen ? 'rotate-90' : ''}`} />
              </button>
              {productsMenuOpen && (
                <div className="absolute left-0 top-full pt-1 w-56 z-50">
                  <div className="bg-white border border-slate-200 rounded-xl shadow-lg py-2">
                    <button
                      onClick={() => navigate('/metalwork')}
                      className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between"
                    >
                      <span>Metal Work</span>
                      <span className="text-xs text-slate-400">{metalworkProducts.length}</span>
                    </button>
                    <button
                      onClick={() => navigate('/airpipe')}
                      className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between"
                    >
                      <span>AIRpipe</span>
                      <span className="text-xs text-slate-400">{airpipeProducts.length}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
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
            <div className="pl-3 border-l-2 border-slate-200 space-y-2">
              <div className="text-xs font-bold uppercase text-slate-400">Products</div>
              <button onClick={() => navigate('/metalwork')} className="block w-full text-left py-1 text-slate-700">Metal Work</button>
              <button onClick={() => navigate('/airpipe')} className="block w-full text-left py-1 text-slate-700">AIRpipe</button>
            </div>
            <button onClick={() => navigate('/about')} className="block w-full text-left py-1.5 text-slate-700">About Us</button>
            <button onClick={() => navigate('/contact')} className="block w-full text-left py-1.5 text-sky-700 font-semibold">Request Quote</button>
          </div>
        )}
      </header>

      {/* Multi-Page Router */}
      <main className="flex-1">
        {path === '/' && (
          <HomePage
            navigate={navigate}
            categories={categories}
            products={products}
            metalworkCount={metalworkProducts.length}
            airpipeCount={airpipeProducts.length}
          />
        )}
        {path === '/metalwork' && (
          <DomainProductsPage
            title="Metal Work & Industrial Pneumatics"
            subtitle="Complete range of Metal Work Pneumatic Fittings, FRL Units, ISO Cylinders, Valves, and Motion Kits."
            products={metalworkProducts}
            categories={categories}
            navigate={navigate}
            onViewSpecs={setSelectedProduct}
            onGetQuote={handleQuoteClick}
          />
        )}
        {path === '/airpipe' && (
          <DomainProductsPage
            title="AIRpipe Aluminium Piping & LP"
            subtitle="Patented quick-connect seamless Aluminium Pipeline Network Systems, Aqua-Pipe Liners, and AIRPipe LP Accessories."
            products={airpipeProducts}
            categories={categories}
            navigate={navigate}
            onViewSpecs={setSelectedProduct}
            onGetQuote={handleQuoteClick}
          />
        )}
        {path === '/about' && <AboutPage />}
        {path === '/contact' && (
          <ContactPage
            form={form}
            setForm={setForm}
            handleSubmit={handleSubmit}
            submitting={submitting}
            submitStatus={submitStatus}
          />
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
