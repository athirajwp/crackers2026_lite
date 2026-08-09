import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import HeroSlider from '../components/HeroSlider';

export default function About() {
  const { settings } = useStore();

  const aboutBannerImages = [
    settings?.about_banner_1 || settings?.about_banner,
    settings?.about_banner_2,
    settings?.about_banner_3,
  ].filter(Boolean);

  const storeName = settings?.store_name || 'Sivakasi Direct Fireworks';
  const discountPercent = settings?.discount_percent || '60';
  const licenseName = settings?.license_name || 'Explosive Factory License';
  const licenseNo = settings?.license_no || 'LE-4/SIVAKASI/2026';

  return (
    <div className="relative text-slate-800 select-none bg-transparent pb-16 animate-fade-in">
      
      {/* 1. Optional Admin Banner Slider */}
      <HeroSlider customImages={aboutBannerImages} hideIfEmpty={true} />

      {/* 2. Core Pillars & Features Grid */}
      <section className="container mx-auto px-4 py-8 relative z-10 w-full">
        <div className="text-center mb-8 space-y-2">
          <span className="text-xs font-black text-crimson-600 uppercase tracking-widest">Our Guarantees</span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Why Families Trust Us Year After Year</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {/* Card 1 */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 w-full">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-crimson-600 text-2xl mb-5 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-industry text-crimson-600"></i>
            </div>
            <h3 className="text-base font-black text-slate-900 tracking-tight mb-2 uppercase">100% Genuine Sivakasi Hub</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Sivakasi is the heart of India's fireworks manufacturing. Every sparkler, flower pot, ground chakkar, and sky shot in our inventory is crafted directly in Sivakasi using strict explosive safety standards.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 w-full">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-crimson-600 text-2xl mb-5 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-leaf text-emerald-600"></i>
            </div>
            <h3 className="text-base font-black text-slate-900 tracking-tight mb-2 uppercase">Eco-Friendly Green Fireworks</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              We exclusively stock CSIR-NEERI approved green crackers designed to reduce emissions by up to 30%, ensuring bright, festive, and low-smoke celebrations for your loved ones.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 w-full">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-crimson-600 text-2xl mb-5 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-truck-shield text-gold-600"></i>
            </div>
            <h3 className="text-base font-black text-slate-900 tracking-tight mb-2 uppercase">Safe Freight & Packing</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              All orders are packed in heavy-duty moisture-proof containers and dispatched through certified legal logistics providers right to your nearest regional delivery hub.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Fireworks Safety & Celebrations Guide */}
      <section className="container mx-auto px-4 py-6 relative z-10 w-full">
        <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-lg border border-slate-200/90 w-full space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div className="space-y-2 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 bg-amber-50 text-gold-900 border border-gold-200 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                <i className="fa-solid fa-shield-halved text-crimson-600"></i> Safety First Always
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Our Fireworks Safety Checklist</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-lg font-medium text-center md:text-left">
              Fireworks bring immense joy when handled with care. Please adhere to these essential guidelines during celebrations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/90 space-y-2 hover:shadow-md hover:border-gold-300 transition-all">
              <div className="w-9 h-9 rounded-xl bg-crimson-600 text-white flex items-center justify-center text-sm font-black shadow-sm">
                1
              </div>
              <h4 className="text-xs font-black text-crimson-700 uppercase tracking-wider">Dry & Cool Storage</h4>
              <p className="text-[11px] sm:text-xs text-slate-600 font-medium leading-relaxed">Keep all un-lit fireworks in sealed boxes inside a cool, dry area away from heat sources.</p>
            </div>

            <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/90 space-y-2 hover:shadow-md hover:border-gold-300 transition-all">
              <div className="w-9 h-9 rounded-xl bg-crimson-600 text-white flex items-center justify-center text-sm font-black shadow-sm">
                2
              </div>
              <h4 className="text-xs font-black text-crimson-700 uppercase tracking-wider">Open Outdoor Spaces</h4>
              <p className="text-[11px] sm:text-xs text-slate-600 font-medium leading-relaxed">Always light crackers in open outdoor areas away from dry foliage, trees, and overhead cables.</p>
            </div>

            <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/90 space-y-2 hover:shadow-md hover:border-gold-300 transition-all">
              <div className="w-9 h-9 rounded-xl bg-crimson-600 text-white flex items-center justify-center text-sm font-black shadow-sm">
                3
              </div>
              <h4 className="text-xs font-black text-crimson-700 uppercase tracking-wider">Long Agarbatti Spark</h4>
              <p className="text-[11px] sm:text-xs text-slate-600 font-medium leading-relaxed">Use a long agarbatti stick to light fuses from arm’s length. Never bend directly over fireworks.</p>
            </div>

            <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/90 space-y-2 hover:shadow-md hover:border-gold-300 transition-all">
              <div className="w-9 h-9 rounded-xl bg-crimson-600 text-white flex items-center justify-center text-sm font-black shadow-sm">
                4
              </div>
              <h4 className="text-xs font-black text-crimson-700 uppercase tracking-wider">Emergency Readiness</h4>
              <p className="text-[11px] sm:text-xs text-slate-600 font-medium leading-relaxed">Keep a bucket of clean water or sand ready nearby for quick dousing after lighting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Official Government Explosive License Card (Moved right after Fireworks Safety) */}
      <section className="container mx-auto px-4 py-4 relative z-10 w-full">
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-amber-200/90 shadow-md w-full flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-crimson-600 flex items-center justify-center text-2xl flex-shrink-0 shadow-xs">
              <i className="fa-solid fa-file-contract text-crimson-600"></i>
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-black uppercase tracking-widest px-3 py-0.5 rounded-full">
                  <i className="fa-solid fa-circle-check text-emerald-600"></i> Government Authorized & Certified
                </span>
              </div>
              <div className="space-y-2 pt-1">
                <p className="text-xs sm:text-sm text-slate-600 font-bold flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span>Factory License Name:</span>
                  <strong className="font-extrabold text-slate-900 bg-amber-50/90 px-3 py-1 rounded-xl border border-amber-200/90 shadow-2xs">{licenseName}</strong>
                </p>
                <p className="text-xs sm:text-sm text-slate-600 font-bold flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span>Official Explosive License No:</span>
                  <strong className="font-mono text-emerald-800 font-black bg-amber-50/90 px-3 py-1 rounded-xl border border-amber-200/90 shadow-2xs">{licenseNo}</strong>
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs font-extrabold text-slate-700 bg-slate-50 px-5 py-3.5 rounded-2xl border border-slate-200/80 w-full md:w-auto justify-center flex-shrink-0">
            <i className="fa-solid fa-shield-halved text-gold-600 text-xl"></i>
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Verification Authority</span>
              <span className="text-slate-900 font-extrabold">Sivakasi Explosives Department</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Call To Action Footer Banner */}
      <section className="container mx-auto px-4 py-6 relative z-10 w-full">
        <div className="bg-gradient-to-r from-crimson-700 via-crimson-600 to-crimson-800 text-white rounded-3xl p-8 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl w-full border border-crimson-800">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">Ready to Order Wholesale Crackers?</h3>
            <p className="text-xs md:text-sm text-crimson-100 font-medium leading-relaxed">
              Explore our complete catalog of sparklers, pots, chakkars, and fancy sky repeaters at factory rates!
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-shrink-0">
            <Link
              to="/"
              className="bg-gold-500 hover:bg-gold-400 text-slate-950 font-black px-7 py-3.5 rounded-2xl text-xs uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all text-center"
            >
              <i className="fa-solid fa-store mr-2"></i> Browse Products
            </Link>
            <Link
              to="/contact"
              className="bg-white/10 hover:bg-white/20 text-white font-extrabold px-6 py-3.5 rounded-2xl text-xs uppercase tracking-widest border border-white/20 backdrop-blur transition-all text-center"
            >
              <i className="fa-solid fa-envelope mr-2"></i> Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
