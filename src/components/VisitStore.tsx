import { MapPin, MessageCircle, Navigation } from 'lucide-react';

export function VisitStore() {
  return (
    <section id="contact" className="bg-[#F3EFE9] py-20 md:py-24 border-t border-[#E8E2D9]">
      <div className="max-w-[1200px] w-[92%] mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2
            className="font-display font-semibold text-[#2C2A26] mb-2"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', textWrap: 'balance' }}
          >
            Visit Our Store
          </h2>
          <p className="text-[#6B6560] text-base">
            Come experience the collection in person at our Mumbai showroom
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-white rounded-xl p-7 md:p-8 border border-[#E8E2D9] flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8B5E3C] mb-2 font-sans">
                  Address
                </h3>
                <p className="text-sm sm:text-base text-[#2C2A26] leading-relaxed">
                  Shop No.7, Bldg.No.50
                  <br />
                  Shraddha Pleasant, Near Gajanan Chowk
                  <br />
                  Kannamwar Nagar No.1, Vikhroli (East)
                  <br />
                  Mumbai – 400083
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8B5E3C] mb-2 font-sans">
                  Contact
                </h3>
                <div className="space-y-1 text-sm sm:text-base text-[#2C2A26]">
                  <div>
                    <a
                      href="tel:+918454876476"
                      className="hover:text-[#8B5E3C] transition-colors tabular-nums"
                    >
                      +91 84548 76476
                    </a>
                  </div>
                  <div>
                    <a
                      href="tel:+918850885639"
                      className="hover:text-[#8B5E3C] transition-colors tabular-nums"
                    >
                      Shop: 88508 85639
                    </a>
                  </div>
                  <div>
                    <a
                      href="mailto:aavranbedbath50@gmail.com"
                      className="hover:text-[#8B5E3C] transition-colors break-all"
                    >
                      aavranbedbath50@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8B5E3C] mb-2 font-sans">
                  Store Timings
                </h3>
                <p className="text-sm sm:text-base text-[#2C2A26]">
                  Open Daily · <span className="tabular-nums">10:00 AM – 9:00 PM</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-7 mt-7 border-t border-[#E8E2D9]">
              <a
                href="https://wa.me/918454876476"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#8B5E3C] hover:bg-[#6D4A2F] text-white text-sm font-medium whitespace-nowrap transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href="https://maps.google.com/?q=Shraddha+Pleasant+Kannamwar+Nagar+Vikhroli+East"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full border border-[#2C2A26] text-[#2C2A26] hover:bg-[#2C2A26] hover:text-white text-sm font-medium whitespace-nowrap transition-colors"
              >
                <Navigation className="w-4 h-4" strokeWidth={1.8} />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#E8E2D9] min-h-[340px] lg:min-h-[430px] bg-[#E8E2D9] relative">
            <iframe
              title="AAVRAN Store Location Map in Vikhroli East, Mumbai"
              src="https://maps.google.com/maps?q=Shraddha+Pleasant+Kannamwar+Nagar+1+Vikhroli+East+Mumbai&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[340px] border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <noscript>
              <div className="p-6 flex items-center gap-2 text-sm text-[#2C2A26]">
                <MapPin className="w-4 h-4 text-[#8B5E3C]" />
                <span>Shraddha Pleasant, Kannamwar Nagar No.1, Vikhroli East, Mumbai</span>
              </div>
            </noscript>
          </div>
        </div>
      </div>
    </section>
  );
}
