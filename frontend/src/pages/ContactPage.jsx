import React from 'react';
import { MapPin, Phone, Clock, Truck, Send } from 'lucide-react';

export default function ContactPage({ form, setForm, handleSubmit, submitting, submitStatus }) {
  return (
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
  );
}
