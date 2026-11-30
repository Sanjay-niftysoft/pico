import React, { useState } from 'react';
import { tamilNaduUniversities } from '../../data/tamilNaduUniversities';

const categories = ['All', 'State Public', 'Deemed-to-be', 'State Private', 'Central'];
const excludedUniversityNames = new Set([
  'Bharathiar University',
  'Central University of Tamil Nadu',
  'Avinashilingam Institute for Home Science and Higher Education for Women',
  'Tamil University',
]);

function UniversityCard({ university }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const logoSrc = university.logoPath
    ? `${import.meta.env.BASE_URL}${university.logoPath.replace(/^\/+/, '')}`
    : null;
  const isVitLogo = university.name === 'Vellore Institute of Technology (VIT)';
  const cardContent = (
    <>
      <div className={`flex h-32 w-full items-center justify-center sm:h-36 ${isVitLogo ? 'rounded-md bg-black' : ''}`}>
        {logoSrc && !logoFailed && (
          <img
            src={logoSrc}
            alt=""
            loading="lazy"
            onError={() => setLogoFailed(true)}
            className="h-full w-full object-contain p-1"
          />
        )}
      </div>
      <p className="mt-3 break-words text-center text-sm font-semibold leading-snug text-[#10233F] [overflow-wrap:anywhere] sm:text-base">
        {university.name}
      </p>
    </>
  );
  const cardClassName =
    'flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#20B7D3] focus-visible:ring-offset-2 sm:min-h-[240px] sm:p-4';

  if (!university.websiteUrl) {
    return (
      <div className={cardClassName} aria-label={university.name}>
        {cardContent}
      </div>
    );
  }

  return (
    <a
      href={university.websiteUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cardClassName}
    >
      {cardContent}
    </a>
  );
}

export default function Clients() {
  const [activeCategory, setActiveCategory] = useState('All');
  const visibleUniversities = tamilNaduUniversities
    .filter(
      (university) =>
        university.logoPath &&
        !excludedUniversityNames.has(university.name) &&
        (activeCategory === 'All' || university.category === activeCategory)
    )
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));

  return (
    <div className="min-h-screen bg-[#F4F7FD] px-4 pb-16 pt-28 text-[#101828] sm:px-6 sm:pb-20 sm:pt-32 lg:px-8">
      <section className="mx-auto max-w-[1440px]" aria-labelledby="universities-heading">
        <h1
          id="universities-heading"
          className="text-center font-heading text-3xl font-extrabold tracking-tight text-[#030B7D] sm:text-4xl md:text-5xl"
        >
          Universities in Tamil Nadu
        </h1>

        <div className="mt-7 flex flex-wrap justify-center gap-2 sm:mt-9" aria-label="Filter universities by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#20B7D3] focus-visible:ring-offset-2 ${
                activeCategory === category
                  ? 'border-[#030B7D] bg-[#030B7D] text-white'
                  : 'border-slate-300 bg-white text-[#10233F] hover:border-[#030B7D] hover:text-[#030B7D]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 md:grid-cols-3 xl:grid-cols-5">
          {visibleUniversities.map((university) => (
            <UniversityCard key={university.name} university={university} />
          ))}
        </div>
      </section>
    </div>
  );
}
