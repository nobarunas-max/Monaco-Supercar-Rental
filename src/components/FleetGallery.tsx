import { useMemo, useState } from 'react';
import { Sparkles, Search, ArrowUpRight, Gauge, Zap } from 'lucide-react';
import {
  FLEET_VEHICLES,
  type FleetCategory,
  type SupercarVehicle,
} from '../data/fleet';
import { filterFleetVehicles, formatEur } from '../utils/booking';

interface FleetGalleryProps {
  onPreviewInHero: (vehicle: SupercarVehicle) => void;
  onReserveVehicle: (vehicle: SupercarVehicle) => void;
}

const CATEGORY_TABS: { id: FleetCategory; label: string }[] = [
  { id: 'all', label: 'All Fleet' },
  { id: 'ferrari', label: 'Ferrari' },
  { id: 'lamborghini', label: 'Lamborghini' },
  { id: 'grand-tourer', label: 'Rolls-Royce' },
];

export function FleetGallery({
  onPreviewInHero,
  onReserveVehicle,
}: FleetGalleryProps) {
  const [category, setCategory] = useState<FleetCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVehicles = useMemo(
    () => filterFleetVehicles(FLEET_VEHICLES, category, searchQuery),
    [category, searchQuery],
  );

  return (
    <section
      id="fleet"
      className="py-20 px-6 max-w-[1320px] mx-auto border-b border-[#D4AF37]/15 scroll-mt-[84px]"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#E6C16E] font-semibold">
            Monte-Carlo Collection · Curated Specifications
          </p>
          <h2
            className="font-display text-4xl sm:text-5xl font-semibold text-[#F7F2E7] mt-1.5"
            style={{ textWrap: 'balance' }}
          >
            Curated Riviera Fleet
          </h2>
          <p className="text-sm sm:text-base text-[#C7B9A5] mt-2 max-w-2xl">
            Every vehicle is Monaco or French Riviera registered, maintained to
            factory atelier standards, and delivered direct to your hotel, yacht,
            or private terminal.
          </p>
        </div>

        {/* Interactive Filter Controls & Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div
            role="tablist"
            aria-label="Filter fleet by marque"
            className="flex items-center gap-1 p-1 bg-[#16120D] border border-[#D4AF37]/25 rounded-lg overflow-x-auto"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#A6121A] to-[#7D0B12] text-white shadow-sm'
                      : 'text-[#CFC3B1] hover:text-[#F5DC93]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative">
            <label htmlFor="fleet-search" className="sr-only">
              Search supercar model
            </label>
            <Search className="w-4 h-4 text-[#E6C16E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="fleet-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search model or V12..."
              className="w-full sm:w-56 pl-9 pr-3 py-2 rounded-lg bg-[#16120D] border border-[#D4AF37]/25 text-sm text-[#F7F2E7] placeholder:text-[#8E816E] focus:outline-none focus:border-[#E6C16E]/70"
            />
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C7B9A5] mb-6">
        <span data-testid="fleet-count" className="tabular-nums font-medium text-[#E6C16E]">
          Showing {filteredVehicles.length} of {FLEET_VEHICLES.length} vehicles
        </span>
        <span className="text-[#C7B9A5]">
          24/7 Dispatch · Monaco · Cannes · Nice · Saint-Tropez
        </span>
      </div>

      {/* Empty State */}
      {filteredVehicles.length === 0 ? (
        <div className="rounded-xl bg-[#15110C] border border-[#D4AF37]/25 py-14 px-6 text-center">
          <p className="font-display text-2xl text-[#F7F2E7]">
            No vehicles match &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="text-sm text-[#C7B9A5] mt-1.5">
            Reset the filter or contact our 24/7 concierge for off-catalog
            bespoke requests.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setSearchQuery('');
            }}
            className="mt-5 px-5 py-2.5 rounded-lg bg-gradient-to-b from-[#F2D587] via-[#CFA147] to-[#A37623] text-[#140F09] text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-all cursor-pointer"
          >
            Show All Vehicles
          </button>
        </div>
      ) : (
        /* 3-Column Uniform Fleet Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredVehicles.map((car) => {
            const topAccent =
              car.category === 'ferrari'
                ? 'from-[#A6121A] via-[#D94F38] to-[#E6C16E]'
                : car.category === 'lamborghini'
                  ? 'from-[#E6C16E] via-[#C99B3B] to-[#A6121A]'
                  : 'from-[#F5DC93] via-[#CFA147] to-[#7C5A1E]';

            return (
              <article
                key={car.id}
                data-testid={`fleet-card-${car.id}`}
                className="group rounded-xl bg-[#15110C] border border-[#D4AF37]/20 hover:border-[#E6C16E]/55 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 shadow-xl shadow-black/40"
              >
                <div className={`h-[2px] w-full bg-gradient-to-r ${topAccent}`} />

                {/* Imagery (Uniform 4:3 with warm espresso vignette fade) */}
                <div className="relative aspect-[4/3] bg-[#1E1812] overflow-hidden">
                  <img
                    src={car.image}
                    alt={`${car.name} — ${car.trim}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`w-full h-full object-cover ${
                      car.id === 'lamborghini-svj-roadster'
                        ? 'object-[22%_96%]'
                        : 'object-center'
                    } transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#15110C] via-[#15110C]/45 to-transparent pointer-events-none" />
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#C7B9A5]">
                      <span className="text-[#E6C16E] font-medium">{car.brand}</span>
                      <span aria-hidden="true" className="text-[#D4AF37]">·</span>
                      <span>{car.year}</span>
                      <span aria-hidden="true" className="text-[#D4AF37]">·</span>
                      <span className="truncate text-[#DFD3C1]">{car.locationShot}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3 mt-1.5">
                      <h3 className="text-lg font-semibold text-[#F7F2E7]">
                        {car.name}
                      </h3>
                      <div className="text-right shrink-0">
                        <span className="font-mono-tabular text-base font-semibold text-[#E8C678]">
                          {formatEur(car.dailyRateEur)}
                        </span>
                        <span className="text-xs text-[#A89A84]"> / day</span>
                      </div>
                    </div>

                    <p className="text-xs text-[#B8AA96] mt-1">{car.trim}</p>

                    {/* Spec Strip */}
                    <div className="mt-4 pt-3.5 border-t border-[#D4AF37]/15 grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-[#A89A84] block">Power</span>
                        <span className="font-mono-tabular text-[#F7F2E7] inline-flex items-center gap-1 mt-0.5 font-medium">
                          <Zap className="w-3 h-3 text-[#E6C16E]" />
                          {car.horsepower} {car.powerUnit}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#A89A84] block">0–100 km/h</span>
                        <span className="font-mono-tabular text-[#F7F2E7] inline-flex items-center gap-1 mt-0.5 font-medium">
                          <Gauge className="w-3 h-3 text-[#E6C16E]" />
                          {car.zeroToHundredSec}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#A89A84] block">Top Speed</span>
                        <span className="font-mono-tabular text-[#F5DC93] block mt-0.5 font-medium">
                          {car.topSpeedKmh} km/h
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onPreviewInHero(car)}
                      aria-label={`Select ${car.name} on hero showcase`}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#221B13] hover:bg-[#2F251B] border border-[#D4AF37]/30 text-xs font-medium text-[#F5DC93] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#E6C16E]" />
                      <span>Preview Stage</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onReserveVehicle(car)}
                      aria-label={`Reserve ${car.name}`}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-gradient-to-r from-[#A6121A] to-[#7D0B12] hover:brightness-110 border border-[#F28482]/25 text-xs font-semibold text-white transition-all whitespace-nowrap cursor-pointer"
                    >
                      <span>Reserve</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Editorial Casino Square Showcase Strip */}
      <div className="mt-14 rounded-xl bg-gradient-to-br from-[#19140E] via-[#130F0B] to-[#1D1311] border border-[#D4AF37]/25 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xl shadow-black/45">
        <div className="lg:col-span-7 relative min-h-[260px]">
          <img
            src="/assets/aistudio/Screenshot_2026-12-18_140545_183b4246.png"
            alt="Monaco Supercar Rental fleet outside Casino de Monte-Carlo"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center sepia-[0.08]"
          />
        </div>
        <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#E6C16E] font-semibold">
              Casino de Monte-Carlo · Hôtel de Paris
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#F7F2E7] mt-2">
              VIP Event &amp; Grand Prix Convoys
            </h3>
            <p className="text-sm text-[#C7B9A5] leading-relaxed mt-3">
              From single-day Riviera coastal drives to synchronized multi-car
              arrivals at Place du Casino, Monaco Yacht Show, and Cannes Film
              Festival red-carpet transfers.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#D4AF37]/20">
            <div>
              <div className="font-mono-tabular text-xl font-semibold text-[#E8C678]">
                24/7
              </div>
              <div className="text-xs text-[#A89A84] mt-0.5">Live Dispatch</div>
            </div>
            <div>
              <div className="font-mono-tabular text-xl font-semibold text-[#F5DC93]">
                15 min
              </div>
              <div className="text-xs text-[#A89A84] mt-0.5">Monaco Drop</div>
            </div>
            <div>
              <div className="font-mono-tabular text-xl font-semibold text-[#E8C678]">
                4 Hubs
              </div>
              <div className="text-xs text-[#A89A84] mt-0.5">French Riviera</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
