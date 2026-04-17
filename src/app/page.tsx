import MatchaCanvas from "@/components/MatchaCanvas";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050505] text-white/90 font-sans selection:bg-[#7ff48b] selection:text-black">
      <MatchaCanvas />
      
      {/* COMPLEX PROFILE */}
      <section className="w-full py-40 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row gap-16 justify-between items-start">
          <div className="md:w-5/12">
            <h2 className="text-sm font-semibold tracking-[0.2em] text-[#7ff48b] mb-4">COMPLEX PROFILE</h2>
            <p className="text-3xl md:text-5xl font-medium tracking-tight leading-[1.1]">
              A symphony of contrasting flavors that shouldn't work, but perfectly do.
            </p>
          </div>
          <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-16">
            {[
              { title: "Umami", desc: "Deep, savory notes from ceremonial grade matcha." },
              { title: "Sweet", desc: "Subtle sweetness from artisan oat milk." },
              { title: "Bold", desc: "Robust kick from double-shot espresso." },
              { title: "Creamy", desc: "Velvety texture that coats the palate." },
            ].map((item, i) => (
              <div key={i} className="flex flex-col border-l border-[#7ff48b]/30 pl-6">
                <span className="text-2xl font-bold mb-3">{item.title}</span>
                <span className="text-white/60 text-base leading-relaxed max-w-[200px]">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INGREDIENTS */}
      <section className="w-full py-40 bg-[#0a0a0a] border-y border-white/5 relative z-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col gap-32">
          {[
            { tag: "01", name: "Ceremonial Matcha", origin: "Uji, Kyoto", desc: "Shade-grown for 30 days, stone-ground to a fine emerald powder. Rich in L-Theanine for calm focus." },
            { tag: "02", name: "Single-Origin Espresso", origin: "Ethiopia Yirgacheffe", desc: "Bright, floral notes with a hint of citrus. The caffeine kick that cuts through the creaminess." },
            { tag: "03", name: "Artisan Oat Milk", origin: "House Blend", desc: "Barista-grade silkiness. Neutral sweetness that elevates the matcha and espresso layout." },
          ].map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row items-baseline gap-6 md:gap-24 group">
              <div className="text-7xl md:text-[10rem] font-black text-transparent md:w-1/4 transition-colors duration-500 tracking-tighter" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.15)" }}>
                {item.tag}
              </div>
              <div className="flex flex-col md:w-1/2 border-b border-white/10 pb-16">
                <h3 className="text-4xl md:text-5xl font-bold mb-4 group-hover:text-[#7ff48b] transition-colors">{item.name}</h3>
                <span className="text-[#7ff48b] text-sm font-semibold tracking-widest mb-8 uppercase">{item.origin}</span>
                <p className="text-white/60 text-xl leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="w-full py-40 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { quote: "Pure aesthetic perfection. Tastes even better than it looks.", author: "Sarah J.", role: "Verified Buyer" },
            { quote: "The dirty pour is a morning ritual I can't live without now.", author: "David K.", role: "Coffee Enthusiast" },
            { quote: "Finally, a matcha latte that respects the coffee.", author: "Elena R.", role: "Barista" },
          ].map((review, i) => (
            <div key={i} className="bg-[#0c0c0c] p-10 rounded-3xl flex flex-col border border-white/5 hover:border-[#7ff48b]/30 transition-all duration-500">
              <div className="flex gap-1.5 mb-8 text-[#7ff48b]">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              <p className="text-2xl font-light leading-snug mb-10 flex-grow">"{review.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center font-bold text-lg">
                  {review.author[0]}
                </div>
                <div>
                  <p className="font-bold text-lg">{review.author}</p>
                  <p className="text-[#7ff48b] text-sm font-medium">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-32 mb-16 relative z-10 px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-b from-[#111111] to-[#050505] p-16 md:p-32 rounded-[3rem] border border-white/10 text-center flex flex-col items-center">
          <span className="bg-[#7ff48b]/10 text-[#7ff48b] px-5 py-2 rounded-full text-sm font-bold tracking-widest uppercase mb-10 border border-[#7ff48b]/20">Limited Daily Batches</span>
          <div className="text-8xl md:text-[10rem] font-bold mb-8 tracking-tighter leading-none">$8.50</div>
          <p className="text-white/50 mb-16 max-w-sm text-lg">Free shipping on orders over $50. Freshness guaranteed.</p>
          <button className="w-full sm:w-auto bg-[#7ff48b] text-black px-12 py-6 rounded-full font-bold text-xl tracking-wide hover:bg-white hover:scale-105 transition-all duration-300 flex items-center justify-center gap-4 group">
            SECURE YOUR CUP
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-2 transition-transform">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full py-12 border-t border-white/10 text-center flex items-center justify-center relative z-10 bg-[#050505]">
        <div className="flex flex-col md:flex-row items-center gap-8 text-xs font-semibold tracking-widest text-white/40">
          <p>© 2026 THE ARTISAN LATTE. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#7ff48b] transition-colors">INSTAGRAM</a>
            <a href="#" className="hover:text-[#7ff48b] transition-colors">TIKTOK</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
