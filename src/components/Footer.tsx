export function Footer() {
  return (
    <footer className="bg-[#2C2A26] text-white/80 py-12">
      <div className="max-w-[1200px] w-[92%] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <a href="#home" className="font-display text-lg font-bold tracking-[0.14em] text-white">
            <span className="text-[#C9A87C] font-semibold mr-2">आवरण</span>
            AAVRAN
          </a>
          <p className="text-sm text-white/65 mt-1.5">
            Premium Bed &amp; Bath Linen for a Beautiful Home
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-6 text-sm">
          <a href="#home" className="hover:text-white transition-colors">
            Home
          </a>
          <a href="#collections" className="hover:text-white transition-colors">
            Collections
          </a>
          <a href="#products" className="hover:text-white transition-colors">
            Shop
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Visit Store
          </a>
        </nav>

        <p className="text-xs text-white/55">© {new Date().getFullYear()} AAVRAN. All rights reserved.</p>
      </div>
    </footer>
  );
}
