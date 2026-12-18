import { useState } from 'react';
import { Award, Compass, Crown, ShieldCheck, ArrowUpRight } from 'lucide-react';

interface ExperienceExclusiveSectionProps {
  onOpenBooking: () => void;
}

const EXPERIENCE_TIERS = [
  {
    id: 'experience',
    eyebrow: 'Signature Riviera Drives',
    title: 'Monaco Experience & Grand Corniche',
    description:
      'Drive from Place du Casino across the high cliffs of La Turbie and Cap-Ferrat with custom GPS grand-tour routes, discreet roadside support, and valet coordination at every five-star stop.',
    highlights: [
      { label: 'Delivery Speed', value: '15 Min', detail: 'Monaco Casino Square' },
      { label: 'Airport Access', value: 'Tarmac', detail: 'Nice Côte d’Azur NCE' },
      { label: 'Coverage', value: 'EU Full', detail: 'Zero-hassle comprehensive cover' },
    ],
    image: '/assets/aistudio/Screenshot_2026-12-18_140545_183b4246.png',
    alt: 'Monaco Exotics convoy outside Casino de Monte-Carlo',
  },
  {
    id: 'exclusive',
    eyebrow: 'Private Allocations',
    title: 'Exclusive Yacht & Grand Prix Vault',
    description:
      'Reserved off-market hypercar allocations, synchronized multi-car convoy arrivals for the Monaco Grand Prix, Cannes Film Festival red-carpet drops, and dedicated Port Hercule quay transfers.',
    highlights: [
      { label: 'Convoy Desk', value: 'Multi-Car', detail: 'Custom Ferrari & Lambo fleets' },
      { label: 'Chauffeur Suite', value: 'Bespoke', detail: 'Multilingual private chauffeurs' },
      { label: 'Security', value: 'Discreet', detail: 'Private villa & yacht berth drops' },
    ],
    image: '/assets/aistudio/Screenshot_2026-12-18_140618_2db66482.png',
    alt: 'Ferrari SF90 Stradale private handover outside Hôtel de Paris Monte-Carlo',
  },
];

export function ExperienceExclusiveSection({
  onOpenBooking,
}: ExperienceExclusiveSectionProps) {
  const [activeTab, setActiveTab] = useState<'experience' | 'exclusive'>('experience');
  const activePanel =
    EXPERIENCE_TIERS.find((t) => t.id === activeTab) ?? EXPERIENCE_TIERS[0];

  return (
    <section
      id="experience"
      className="py-20 px-6 max-w-[1320px] mx-auto border-b border-[#D4AF37]/20 scroll-mt-[84px]"
    >
      {/* Anchor target for #exclusive */}
      <div id="exclusive" className="scroll-mt-[84px]" />

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#E5C158] font-semibold">
            Bespoke Monte-Carlo Hospitality
          </p>
          <h2
            className="font-display text-4xl sm:text-5xl font-semibold text-[#F7F2E7] mt-1.5"
            style={{ textWrap: 'balance' }}
          >
            The Riviera Experience &amp; Exclusive Club
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Select Monaco Exotics privilege tier"
          className="flex items-center gap-1.5 p-1 rounded-xl bg-black/50 backdrop-blur-md border border-amber-500/30 self-start lg:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'experience'}
            onClick={() => setActiveTab('experience')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'experience'
                ? 'bg-gradient-to-r from-[#B91C1C] to-[#991B1B] text-white shadow'
                : 'text-[#DED2BE] hover:text-[#E5C158]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Experience</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'exclusive'}
            onClick={() => setActiveTab('exclusive')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'exclusive'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#B08427] text-[#120D08] shadow'
                : 'text-[#DED2BE] hover:text-[#E5C158]'
            }`}
          >
            <Crown className="w-3.5 h-3.5" />
            <span>Exclusive Club</span>
          </button>
        </div>
      </div>

      {/* Interactive Showcase Card */}
      <div className="rounded-2xl bg-[#14100C]/90 backdrop-blur-md border border-[#D4AF37]/30 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-2xl">
        <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[340px]">
          <img
            src={activePanel.image}
            alt={activePanel.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center sepia-[0.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14100C] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#14100C]/65 pointer-events-none" />
        </div>

        <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#E5C158] font-semibold">
              {activePanel.eyebrow}
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#F7F2E7] mt-2">
              {activePanel.title}
            </h3>
            <p className="text-sm text-[#C7B9A5] leading-relaxed mt-3">
              {activePanel.description}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#D4AF37]/20">
            {activePanel.highlights.map((h) => (
              <div key={h.label}>
                <div className="font-mono-tabular text-base sm:text-lg font-semibold text-[#E5C158]">
                  {h.value}
                </div>
                <div className="text-[11px] text-[#DED2BE] font-medium mt-0.5">
                  {h.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#C7B9A5]">
              <ShieldCheck className="w-4 h-4 text-[#E5C158]" />
              <span>Comprehensive Monaco Insurance</span>
            </span>
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#B91C1C] to-[#991B1B] hover:brightness-110 text-xs font-semibold uppercase tracking-wider text-white transition-all cursor-pointer"
            >
              <span>Arrange Privilege</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* About / Heritage Strip */}
      <div
        id="about"
        className="mt-10 rounded-xl bg-black/40 border border-[#D4AF37]/20 p-6 sm:p-7 grid grid-cols-1 md:grid-cols-3 gap-6 scroll-mt-[84px]"
      >
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
            <Award className="w-4 h-4" />
            <span>About Monaco Exotics</span>
          </div>
          <p className="text-sm text-[#DED2BE] mt-2 leading-relaxed">
            Operating directly from Place du Casino and Port Hercule, our
            atelier curates factory-spec Ferrari, Lamborghini, and Rolls-Royce
            models for discerning Riviera arrivals.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
            Transparent Delivery Terms
          </h4>
          <p className="text-sm text-[#C7B9A5] mt-2 leading-relaxed">
            Complimentary 15-minute curb-side delivery anywhere in Monaco, plus
            direct tarmac transfers at Nice Airport (NCE), Cannes, and
            Saint-Tropez.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
            24/7 White-Glove Care
          </h4>
          <p className="text-sm text-[#C7B9A5] mt-2 leading-relaxed">
            Multilingual fleet directors remain on standby 24h/24 via private
            WhatsApp for itinerary changes, hotel valets, and yacht pier
            coordination.
          </p>
        </div>
      </div>
    </section>
  );
}
