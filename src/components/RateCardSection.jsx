import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Search,
  X,
  AlertTriangle,
  Clock,
  ShieldCheck,
  Globe,
  Headphones,
  Calculator,
  ArrowRight,
  Phone,
  Scale,
  Check,
} from 'lucide-react';
import {
  RATE_CARD_META,
  RATE_CARD_ZONES,
  ALL_RATE_DESTINATIONS,
} from '../config/rateCardData';
import { CONTACT_CONFIG, buildWhatsAppUrl } from '../config/contactConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';

function WhatsAppSmallIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.711 1.456h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const VALUE_PILLARS = [
  {
    title: 'On-Time Delivery',
    subtitle: 'Planned dispatches across corridors',
    icon: Clock,
  },
  {
    title: 'Safe & Secure Transit',
    subtitle: 'Dedicated cargo handling & care',
    icon: ShieldCheck,
  },
  {
    title: 'Pan India Network',
    subtitle: 'Coverage across all 35 States & UTs',
    icon: Globe,
  },
  {
    title: 'Dedicated Support',
    subtitle: 'Direct coordinator assistance',
    icon: Headphones,
  },
];

export default function RateCardSection() {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.08 });
  const [activeZone, setActiveZone] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Quick Freight Estimator state
  const [selectedCode, setSelectedCode] = useState('OD');
  const [tier, setTier] = useState('metro');
  const [weightInput, setWeightInput] = useState('1000');

  const selectedDestination = useMemo(() => {
    return (
      ALL_RATE_DESTINATIONS.find((d) => d.code === selectedCode) ||
      ALL_RATE_DESTINATIONS[0]
    );
  }, [selectedCode]);

  const parsedWeight = Number(weightInput);
  const effectiveWeight =
    Number.isFinite(parsedWeight) && parsedWeight > 0
      ? Math.max(parsedWeight, RATE_CARD_META.minimumWeightKg)
      : RATE_CARD_META.minimumWeightKg;
  const isBelowMinimum =
    weightInput.trim() !== '' &&
    Number.isFinite(parsedWeight) &&
    parsedWeight > 0 &&
    parsedWeight < RATE_CARD_META.minimumWeightKg;

  const activeUnitRate =
    tier === 'metro' ? selectedDestination.metro : selectedDestination.nonMetro;
  const estimatedTotal = activeUnitRate * effectiveWeight;

  // Filtered zones based on zone tab and search query
  const filteredZones = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return RATE_CARD_ZONES.filter(
      (zone) => activeZone === 'all' || zone.id === activeZone
    )
      .map((zone) => {
        if (!query) return zone;
        const matchingStates = zone.states.filter(
          (item) =>
            item.state.toLowerCase().includes(query) ||
            item.code.toLowerCase().includes(query) ||
            zone.name.toLowerCase().includes(query)
        );
        return { ...zone, states: matchingStates };
      })
      .filter((zone) => zone.states.length > 0);
  }, [activeZone, searchQuery]);

  const estimatorWhatsAppUrl = useMemo(() => {
    const tierLabel = tier === 'metro' ? 'Metro' : 'Non-Metro';
    const message = [
      'RATE ENQUIRY — ROLTA LOGISTICS PRIVATE LIMITED',
      '',
      'Origin: Telangana (TG)',
      `Destination: ${selectedDestination.state} (${selectedDestination.code})`,
      `Location Category: ${tierLabel}`,
      `Shipment Weight: ${effectiveWeight} kg`,
      `Indicative Rate Card Value: ₹${activeUnitRate}/kg (Est. ₹${estimatedTotal.toLocaleString('en-IN')})`,
      '',
      'Please confirm the actual booking rate and truck availability for this shipment.',
    ].join('\n');

    return buildWhatsAppUrl(message, CONTACT_CONFIG.whatsappNumber);
  }, [selectedDestination, tier, effectiveWeight, activeUnitRate, estimatedTotal]);

  const handleSelectRow = (code) => {
    setSelectedCode(code);
  };

  return (
    <section
      ref={sectionRef}
      id="rate-card"
      aria-label="Domestic Delivery Rate Card from Telangana"
      className="py-16 sm:py-24 bg-[#F7F9FC] border-b border-gray-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ============================================================
            1. SECTION HEADER
            ============================================================ */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white border border-[#2567A8]/30 text-[#2567A8] text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>DOMESTIC DELIVERY RATE CARD</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111827] tracking-tight leading-tight">
              From Telangana (TG) to Any Location
            </h2>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              Zone-wise domestic delivery tariff across Metro and Non-Metro destinations nationwide. Select any state below to calculate an indicative freight estimate and confirm your booking rate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex items-center space-x-2.5 px-4 py-2.5 bg-[#111827] text-white border border-gray-800 text-xs font-bold uppercase tracking-wider shadow-xs">
              <Scale className="w-4 h-4 text-[#F6DE50] shrink-0" />
              <span>{RATE_CARD_META.minimumNote}</span>
            </div>
          </div>
        </div>

        {/* ============================================================
            2. QUICK FREIGHT RATE ESTIMATOR (Interactive Utility Card)
            ============================================================ */}
        <div
          className={`bg-white border border-gray-200 shadow-xs mb-8 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '100ms' }}
        >
          <div className="bg-[#111827] text-white px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-gray-800">
            <div className="flex items-center space-x-2.5">
              <Calculator className="w-4 h-4 text-[#F6DE50]" />
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                Quick Freight Estimator (Origin: Telangana - TG)
              </span>
            </div>
            <span className="text-[11px] font-semibold text-[#F6DE50]">
              Indicative Tariff Calculator
            </span>
          </div>

          <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Estimator Controls */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Destination Selector */}
              <div>
                <label
                  htmlFor="rate-estimator-state"
                  className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1.5"
                >
                  Destination State / UT
                </label>
                <select
                  id="rate-estimator-state"
                  value={selectedCode}
                  onChange={(e) => setSelectedCode(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#F7F9FC] border border-gray-300 text-sm font-semibold text-[#111827] focus:outline-none focus:border-[#2567A8] focus:bg-white cursor-pointer"
                >
                  {RATE_CARD_ZONES.map((zone) => (
                    <optgroup key={zone.id} label={zone.name}>
                      {zone.states.map((item) => (
                        <option key={item.code} value={item.code}>
                          {item.state} ({item.code})
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              {/* Metro vs Non-Metro Toggle */}
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                  Delivery Category
                </span>
                <div className="grid grid-cols-2 border border-gray-300 bg-[#F7F9FC] p-0.5">
                  <button
                    type="button"
                    onClick={() => setTier('metro')}
                    className={`py-2 px-2 text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer ${
                      tier === 'metro'
                        ? 'bg-[#2567A8] text-white'
                        : 'text-gray-700 hover:text-[#111827]'
                    }`}
                  >
                    Metro (₹{selectedDestination.metro})
                  </button>
                  <button
                    type="button"
                    onClick={() => setTier('nonMetro')}
                    className={`py-2 px-2 text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer ${
                      tier === 'nonMetro'
                        ? 'bg-[#2567A8] text-white'
                        : 'text-gray-700 hover:text-[#111827]'
                    }`}
                  >
                    Non-Metro (₹{selectedDestination.nonMetro})
                  </button>
                </div>
              </div>

              {/* Weight Input */}
              <div>
                <label
                  htmlFor="rate-estimator-weight"
                  className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1.5"
                >
                  Cargo Weight (kg)
                </label>
                <div className="relative">
                  <input
                    id="rate-estimator-weight"
                    type="number"
                    min={RATE_CARD_META.minimumWeightKg}
                    step="100"
                    value={weightInput}
                    onChange={(e) => setWeightInput(e.target.value)}
                    placeholder="Min 1000"
                    className="w-full px-3 py-2.5 pr-10 bg-[#F7F9FC] border border-gray-300 text-sm font-bold text-[#111827] tabular-nums focus:outline-none focus:border-[#2567A8] focus:bg-white"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400 pointer-events-none">
                    kg
                  </span>
                </div>
                {isBelowMinimum && (
                  <p className="text-[11px] text-amber-700 font-semibold mt-1">
                    Calculated at min. 1,000 kg shipment requirement.
                  </p>
                )}
              </div>
            </div>

            {/* Estimator Output & CTA */}
            <div className="lg:col-span-4 bg-[#F7F9FC] border border-gray-200 p-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-stretch xl:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  Estimated Freight ({effectiveWeight.toLocaleString('en-IN')} kg)
                </p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-black text-[#111827] tabular-nums">
                    ₹{estimatedTotal.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs font-bold text-[#2567A8]">
                    @ ₹{activeUnitRate}/kg
                  </span>
                </div>
              </div>

              <a
                href={estimatorWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2.5 bg-[#2567A8] hover:bg-[#1d5389] text-white text-xs font-extrabold uppercase tracking-wider transition-all duration-200 shadow-xs shrink-0 group w-full sm:w-auto lg:w-full xl:w-auto"
              >
                <WhatsAppSmallIcon className="w-4 h-4 mr-2 text-[#25D366]" />
                <span>Confirm Rate</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 text-[#F6DE50] transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* ============================================================
            3. ZONE FILTER TABS & SEARCH CONTROLS
            ============================================================ */}
        <div
          className={`flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '150ms' }}
        >
          {/* Zone Tabs */}
          <div
            role="tablist"
            aria-label="Filter rate card by India zone"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeZone === 'all'}
              onClick={() => setActiveZone('all')}
              className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                activeZone === 'all'
                  ? 'bg-[#111827] text-white border-[#111827]'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-[#2567A8] hover:text-[#2567A8]'
              }`}
            >
              All Zones ({ALL_RATE_DESTINATIONS.length})
            </button>

            {RATE_CARD_ZONES.map((zone) => (
              <button
                key={zone.id}
                type="button"
                role="tab"
                aria-selected={activeZone === zone.id}
                onClick={() => setActiveZone(zone.id)}
                className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  activeZone === zone.id
                    ? 'bg-[#2567A8] text-white border-[#2567A8]'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-[#2567A8] hover:text-[#2567A8]'
                }`}
              >
                {zone.shortName}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search state or code (e.g. WB, Odisha)..."
              aria-label="Search destination state or UT"
              className="w-full pl-9 pr-9 py-2 bg-white border border-gray-300 text-xs sm:text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#2567A8]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear state search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 p-0.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* ============================================================
            4. ZONE TABLES GRID + IMPORTANT NOTE BOX
            ============================================================ */}
        {filteredZones.length === 0 ? (
          <div className="bg-white border border-gray-200 p-10 text-center space-y-3">
            <p className="text-base font-bold text-[#111827]">
              No matching states or UTs found for &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="text-xs sm:text-sm text-gray-600">
              Try searching by state name (e.g. Telangana, West Bengal) or clear the filter to view all 35 destinations.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveZone('all');
              }}
              className="inline-flex items-center px-4 py-2 bg-[#2567A8] text-white text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-[#1d5389]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {filteredZones.map((zone, zIdx) => (
              <div
                key={zone.id}
                className="bg-white border border-gray-200 shadow-xs overflow-hidden transition-all duration-300 hover:border-[#2567A8]/50"
              >
                {/* Zone Header */}
                <div className="bg-[#2567A8] text-white px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-[#F6DE50] shrink-0" />
                    <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider">
                      {zone.name}
                    </h3>
                  </div>
                  <span className="text-[11px] font-bold bg-[#111827]/30 border border-white/20 px-2.5 py-0.5 whitespace-nowrap">
                    {zone.states.length}{' '}
                    {zone.states.length === 1 ? 'Destination' : 'Destinations'}
                  </span>
                </div>

                {/* Zone Table */}
                <div className="w-full overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#111827] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                        <th scope="col" className="py-2.5 px-3.5 sm:px-5">
                          Destination State / UT
                        </th>
                        <th scope="col" className="py-2.5 px-2.5 sm:px-4 text-right whitespace-nowrap">
                          Metro
                        </th>
                        <th scope="col" className="py-2.5 px-3.5 sm:px-5 text-right whitespace-nowrap">
                          Non-Metro
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
                      {zone.states.map((row, idx) => {
                        const isSelected = row.code === selectedCode;
                        return (
                          <tr
                            key={row.code}
                            onClick={() => handleSelectRow(row.code)}
                            title={`Click to calculate freight for ${row.state} (${row.code})`}
                            className={`cursor-pointer transition-colors ${
                              isSelected
                                ? 'bg-[#2567A8]/10'
                                : idx % 2 === 1
                                ? 'bg-[#F7F9FC] hover:bg-[#2567A8]/5'
                                : 'bg-white hover:bg-[#2567A8]/5'
                            }`}
                          >
                            <td className="py-2.5 px-3.5 sm:px-5 font-semibold text-[#111827]">
                              <div className="flex items-center justify-between gap-2">
                                <span className="flex items-center gap-2 min-w-0">
                                  <span className="truncate">{row.state}</span>
                                  <span className="inline-block px-1.5 py-0.5 text-[10px] font-mono font-bold bg-gray-100 text-gray-600 border border-gray-200 shrink-0">
                                    {row.code}
                                  </span>
                                </span>
                                {isSelected && (
                                  <Check className="w-3.5 h-3.5 text-[#2567A8] shrink-0" />
                                )}
                              </div>
                            </td>
                            <td className="py-2.5 px-2.5 sm:px-4 text-right font-extrabold text-[#111827] tabular-nums whitespace-nowrap">
                              ₹{row.metro}
                            </td>
                            <td className="py-2.5 px-3.5 sm:px-5 text-right font-extrabold text-[#2567A8] tabular-nums whitespace-nowrap">
                              ₹{row.nonMetro}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}

            {/* NOTE & MINIMUM SHIPMENT CALLOUT CARD (Pairs cleanly beside the 5th zone card on desktop) */}
            <div className="bg-white border-2 border-[#F6DE50] shadow-xs flex flex-col justify-between h-full">
              <div>
                <div className="bg-[#F6DE50] text-[#111827] px-5 py-3 flex items-center justify-between gap-2 border-b border-[#e0c735]">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider">
                      Important Booking Note
                    </h3>
                  </div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider bg-[#111827] text-[#F6DE50] px-2.5 py-0.5">
                    Terms Apply
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <p className="text-sm sm:text-base font-bold text-[#111827] leading-relaxed">
                    {RATE_CARD_META.rateDisclaimer}
                  </p>

                  <div className="bg-[#F7F9FC] border border-gray-200 p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-[#111827] text-[#F6DE50] flex items-center justify-center shrink-0">
                        <Scale className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                          Shipment Requirement
                        </p>
                        <p className="text-base font-extrabold text-[#111827]">
                          {RATE_CARD_META.minimumNote}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    Rates listed above are per kg from Telangana (TG) for standard domestic cargo. Final rates depend on cargo dimensions, vehicle type, exact pin code, and loading/unloading schedules. {RATE_CARD_META.termsNote}.
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact"
                  className="flex-1 inline-flex items-center justify-center px-5 py-3 bg-[#111827] hover:bg-[#2567A8] text-white text-xs font-extrabold uppercase tracking-wider transition-colors group"
                >
                  <span>Request Exact Quote</span>
                  <ArrowRight className="w-4 h-4 ml-2 text-[#F6DE50] transition-transform group-hover:translate-x-1" />
                </Link>

                <a
                  href={CONTACT_CONFIG.phoneTel}
                  className="inline-flex items-center justify-center px-4 py-3 bg-[#F7F9FC] hover:bg-gray-100 text-[#111827] border border-gray-300 text-xs font-extrabold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 mr-2 text-[#2567A8]" />
                  <span>{CONTACT_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            5. SERVICE ASSURANCE PILLARS (From Rate Card)
            ============================================================ */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {VALUE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-gray-200 p-4 sm:p-5 flex items-start space-x-3.5 shadow-2xs"
              >
                <div className="w-10 h-10 bg-[#F7F9FC] border border-gray-200 text-[#2567A8] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-extrabold text-[#111827] leading-snug">
                    {pillar.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-gray-600 mt-0.5 leading-snug">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
