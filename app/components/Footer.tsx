import { business } from "../data";

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-accent-500/20 py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-accent-500 flex items-center justify-center skew-x-[-6deg]">
                <span className="display text-dark text-2xl skew-x-[6deg]">SO</span>
              </div>
              <div className="display text-2xl text-chalk">SPORT ON</div>
            </div>
            <p className="mt-5 text-chalk/55 text-sm leading-relaxed">
              Clifton&apos;s top-rated fitness destination. 73 members and counting.
              Game on. Every day.
            </p>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-accent-400 font-bold">Explore</div>
            <ul className="mt-5 space-y-2 text-sm text-chalk/65">
              <li><a href="#about" className="hover:text-accent-400 transition">About</a></li>
              <li><a href="#training" className="hover:text-accent-400 transition">Training</a></li>
              <li><a href="#gallery" className="hover:text-accent-400 transition">Facility</a></li>
              <li><a href="#reviews" className="hover:text-accent-400 transition">Reviews</a></li>
              <li><a href="#contact" className="hover:text-accent-400 transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-accent-400 font-bold">Visit</div>
            <div className="mt-5 text-sm text-chalk/65 leading-relaxed">{business.address}</div>
            <a href={`tel:${business.phoneIntl}`} className="mt-4 inline-block display text-2xl accent-gradient-text hover:opacity-80 transition">
              {business.phone}
            </a>
            <div className="mt-2 text-xs text-chalk/50">{business.hoursSummary}</div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-smoke flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-chalk/40">
          <div>&copy; {new Date().getFullYear()} {business.name}. All rights reserved.</div>
          <div className="uppercase tracking-wider">Preview site &middot; crafted by Ahmasoft</div>
        </div>
      </div>
    </footer>
  );
}
