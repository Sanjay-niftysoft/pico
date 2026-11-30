import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Grid3X3, ArrowRight } from 'lucide-react';
import DecadeBoxesTemplate from './DecadeBoxesTemplate';
import { HOME_CATEGORIES } from '../../shared/components/home/Home';
import leclancheCellImage from '../../assets/images/products/leclanche_cell_1787978608827.jpg';

const getAssetUrl = (url) => {
  if (typeof url === 'string' && url.startsWith('/')) {
    const normalizedUrl = url.startsWith('/demo/') ? url.slice('/demo'.length) : url;
    if (normalizedUrl.startsWith(import.meta.env.BASE_URL || '/')) {
      return normalizedUrl;
    }
    return `${import.meta.env.BASE_URL || '/'}${normalizedUrl.replace(/^\/+/, '')}`;
  }
  return url;
};

const CHAOS_EXPERIMENTS = [
  {
    slug: 'chuas-chaos-circuit',
    title: "CHUA'S CHAOS CIRCUIT",
    image: '/banner/product/ch1 (1).jpg',
    description: "Explore nonlinear circuit behavior and visualize the classic double-scroll chaotic attractor.",
    highlights: ['Nonlinear circuit dynamics', 'Phase-space visualization', 'Bifurcation observation']
  },
  {
    slug: 'mlc-chaos-circuit',
    title: 'MLC CHAOS CIRCUIT',
    image: '/banner/product/ch2.jpg',
    description: 'Demonstrate chaotic and periodic responses in an MLC nonlinear electronic circuit.',
    highlights: ['Nonlinear oscillations', 'Periodic and chaotic states', 'Parameter variation']
  },
  {
    slug: 'chua-diode-characteristics',
    title: "CHUA DIODE CHARACTERISTICS",
    image: '/banner/product/CHAAOS2.png',
    description: 'Study the nonlinear voltage-current response of a Chua diode and its role in circuit chaos.',
    highlights: ['V-I characteristic study', 'Nonlinear device behavior', 'Circuit applications']
  },
  {
    slug: 'lorenz-chaos-theory',
    title: 'LORENZ CHAOS THEORY',
    image: '/banner/product/ch13.jpg',
    description: 'Explore a classic model of deterministic chaos and observe sensitivity to initial conditions.',
    highlights: ['Lorenz attractor', 'Initial-condition sensitivity', 'Time-series analysis']
  },
  {
    slug: 'chaotic-colpitts-oscillator',
    title: 'CHAOTIC COLPITTS OSCILLATOR',
    image: '/banner/product/ch1 (1).jpg',
    description: 'Investigate nonlinear oscillations and chaotic behavior in a Colpitts oscillator.',
    highlights: ['Oscillator dynamics', 'Chaotic waveform observation', 'Parameter-dependent behavior']
  },
  {
    slug: 'chaotic-hartley-oscillator',
    title: 'CHAOTIC HARTLEY OSCILLATOR',
    image: '/banner/product/ch2.jpg',
    description: 'Demonstrate nonlinear oscillation and routes to chaos using a Hartley oscillator.',
    highlights: ['Hartley oscillator study', 'Waveform analysis', 'Nonlinear dynamics']
  },
  {
    slug: 'chaotic-duffing-oscillator',
    title: 'CHAOTIC DUFFING OSCILLATOR',
    image: '/banner/product/ch13.jpg',
    description: 'Explore nonlinear forced oscillations, bifurcations, and chaotic motion in the Duffing system.',
    highlights: ['Forced nonlinear motion', 'Bifurcation observation', 'Chaotic response']
  }
];

const CELL_SUBSTITUTE_PRODUCTS = [
  {
    slug: 'daniel-cell',
    title: 'DANIEL CELL',
    image: '/banner/product/d1.jpg',
    description: 'Demonstrate electrochemical cell operation, electrode reactions, and the development of cell potential.',
    highlights: ['Electrochemical cell principles', 'Electrode reactions', 'Cell potential measurements']
  },
  {
    slug: 'leclanche-cell',
    title: 'LECLANCHE CELL',
    image: leclancheCellImage,
    description: 'Explore the construction and basic operation of a Leclanche cell as an educational electrochemical model.',
    highlights: ['Cell construction', 'Electrochemical conversion', 'Reference cell demonstration']
  },
  {
    slug: 'weston-cadmium-cell',
    title: 'WESTON CADMIUM CELL',
    image: '/banner/product/WestonCadmiumCell.png',
    description: 'Demonstrate a Weston cadmium reference cell and its role in stable voltage comparison.',
    highlights: ['Reference voltage source', 'Stable voltage comparison', 'Calibration applications']
  }
];

const ULTRASONIC_PRODUCTS = [
  {
    slug: 'multi-frequency',
    title: 'MULTI-FREQUENCY ULTRASONIC INTERFEROMETER',
    image: '/banner/product/u1.jpg',
    description: 'Measure sound velocity in liquids with an ultrasonic interferometer that operates at multiple crystal frequencies.',
    highlights: ['Selectable quartz crystal frequencies', 'Sound velocity measurements', 'Liquid sample studies']
  },
  {
    slug: 'ultrasonic-acoustic-grating',
    title: 'ULTRASONIC ACOUSTIC GRATING',
    image: '/banner/product/u2.jpg',
    description: 'Explore how ultrasonic waves create an acoustic grating and diffract light passing through a liquid.',
    highlights: ['Acoustic grating formation', 'Light diffraction patterns', 'Ultrasonic wave studies']
  }
];

const ALL_PRODUCTS = [
  ...HOME_CATEGORIES,
  {
    title: 'MICHELSON INTERFEROMETER',
    slug: 'michelson-interferometer',
    desc: 'Precision optical instrument for measuring wavelengths and refractive indices.'
  },
  {
    title: 'FIBRE OPTICS',
    slug: 'fibre-optics',
    desc: 'Comprehensive setup for studying optical fiber communication and characteristics.'
  },
  {
    title: 'DIODE ZENOTE',
    slug: 'diode-zenote',
    desc: 'Apparatus for studying the V-I characteristics of semiconductor diodes.'
  },
  {
    title: 'TRANSISTOR CHARACTERISTICS',
    slug: 'transistor-characteristics',
    desc: 'Advanced trainer for analyzing NPN and PNP transistor configurations.'
  },
  {
    title: 'SONOMETER',
    slug: 'sonometer',
    desc: 'Classic physics apparatus for studying the frequency of transverse waves.'
  },
  {
    title: 'METER BRIDGE',
    slug: 'meter-bridge',
    desc: 'Wheatstone bridge principle apparatus for precise resistance measurement.'
  },
  {
    title: '10 WIRE POTENTIOMETER',
    slug: '10-wire-potentiometer',
    desc: 'High-precision potentiometer for accurate voltage and EMF comparisons.'
  },
  {
    title: 'DIGITAL POTENTIOMETER',
    slug: 'digital-potentiometer',
    desc: 'Modern digital equivalent for precise potential difference measurements.',
    image: '/DIGITAL POTENTIOMETER/DIGITAL POTENTIOMETER.png'
  },
  {
    title: 'Four Brode Apparatus',
    slug: 'four-probe-apparatus',
    desc: 'Four-probe apparatus setup for determining resistivity of semiconductor samples.'
  },
  {
    title: 'LATER DYNAMIC (CARD.)',
    slug: 'later-dynamic-card',
    desc: 'Dynamic characteristics and advanced study modular card.'
  },
  {
    title: 'STEPHAN CONSTANT',
    slug: 'stephan-constant',
    desc: 'Experimental setup for the verification of Stefan-Boltzmann law.'
  },
  {
    title: 'STRAIN GAUGE',
    slug: 'strain-gauge',
    desc: 'Measurement system for mechanical stress and strain analysis.'
  },
  {
    title: 'PLANCK CONSTANT',
    slug: 'planck-constant',
    desc: 'Experimental kit to determine Planckâ€™s constant using LEDs and photoelectric effect.'
  },
  {
    title: 'AUDIO FREQUENCY OSCILLATOR',
    slug: 'audio-frequency-oscillator',
    desc: 'Variable frequency signal generator for acoustic and electronic experiments.'
  },
  {
    title: 'DC POWER SUPPLIES',
    slug: 'dc-power-supplies',
    desc: 'Regulated and highly stable direct current power sources for labs.'
  },
  {
    title: 'EQUIPMENT',
    slug: 'equipment',
    desc: 'Laboratory equipment for studying magnetic field behavior and magnetic characteristics.'
  },
];

function ProductsCatalog() {
  const [visibleCount, setVisibleCount] = useState(ALL_PRODUCTS.length);
  const [loading, setLoading] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const loadMoreRef = useRef(null);
  const hasMore = visibleCount < ALL_PRODUCTS.length;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    
    // Page load fade-in
    const timer = setTimeout(() => setIsPageLoading(false), 150);
    
    // Scroll reveal observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-8');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  // Infinite scroll observer
  useEffect(() => {
    if (!hasMore || loading) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setLoading(true);
        setTimeout(() => {
          setVisibleCount((prev) => prev + 12);
          setLoading(false);
        }, 450);
      }
    }, { threshold: 0.1 });
    if (loadMoreRef.current) observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasMore, loading]);

  const visibleCategories = ALL_PRODUCTS.slice(0, visibleCount);

  return (
    <div className={`min-h-screen bg-[#F7FAFF] pb-24 font-sans transition-opacity duration-1000 ease-in-out ${isPageLoading ? 'opacity-0' : 'opacity-100'}`}>
      
      {/* HERO BANNER */}
      <div className="w-full relative h-[220px] sm:h-[260px] md:h-[300px] flex flex-col items-center justify-center overflow-hidden mt-20 mb-12 lg:mb-16">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 bg-[#F2F8FD]">
           <img src={getAssetUrl('/hero.png')} alt="Hero Background" className="w-full h-full object-cover" />
        </div>
        
        {/* Content */}
        <div className="relative z-10 px-6 max-w-5xl mx-auto text-center flex flex-col items-center transform transition-all duration-1000 ease-out">
          <span className="inline-block text-[#20B7D3] font-semibold text-[13px] md:text-[15px] tracking-[5px] uppercase mb-4 drop-shadow-sm">
            OUR PRODUCTS
          </span>
          <h1 className="font-heading text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] font-extrabold text-[#10233F] mb-4 leading-tight tracking-tight drop-shadow-md">
            Scientific Instruments
          </h1>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 relative z-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {visibleCategories.map((cat, idx) => {
            const pastelColors = [
              'bg-[#E8F2FA]', 'bg-[#E8FAF0]', 'bg-[#FCF5E8]', 
              'bg-[#FAE8EE]', 'bg-[#EAE8FA]', 'bg-[#E8F2FA]',
              'bg-[#E8FAF0]', 'bg-[#FCE8E8]', 'bg-[#FAE8EE]'
            ];
            const blobColor = pastelColors[idx % pastelColors.length];

            return (
              <Link
                to={`/products?title=${encodeURIComponent(cat.title)}`}
                key={cat.slug}
                className="reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out group bg-white rounded-[20px] sm:rounded-[24px] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.03)] overflow-hidden relative flex flex-col h-full p-5 sm:p-6 lg:p-7 hover:-translate-y-[5px] hover:shadow-[0_15px_40px_rgb(0,0,0,0.08)]"
              >

                {/* 2. Image Placeholder */}
                {cat.image ? (
                  <div className={`w-full flex items-center justify-center relative aspect-[1.15/1] ${blobColor} rounded-[20px] overflow-hidden mb-6`}>
                    <img
                      src={getAssetUrl(cat.image.startsWith('public/') ? cat.image.substring(6) : cat.image)}
                      alt={cat.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover relative z-10 transition-transform duration-300 group-hover:scale-[1.05]"
                    />
                  </div>
                ) : (
                  <div className={`w-full flex items-center justify-center relative aspect-[1.15/1] ${blobColor} rounded-[20px] overflow-hidden mb-6`}>
                    <span className="text-gray-400 font-medium">No Image</span>
                  </div>
                )}

                {/* 1. Name / Title */}
                <h3 className="text-[#030B7D] font-bold text-[14px] sm:text-[15px] xl:text-[16px] leading-[1.3] uppercase mb-4 sm:mb-5 text-center truncate w-full px-2" title={cat.title}>
                  {cat.title}
                </h3>
                <div className="mt-auto w-full">
                  <div className="inline-flex items-center justify-center bg-[#20B7D3] text-white text-[15px] font-semibold px-6 h-[48px] rounded-[12px] w-full group-hover:bg-[#1CA3BC] group-hover:-translate-y-0.5 group-hover:shadow-md transition-all duration-300">
                    View Details <ArrowRight className="w-5 h-5 ml-2" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {hasMore && (
          <div ref={loadMoreRef} className="h-20 w-full mt-10 flex justify-center items-center pointer-events-none">
            {loading && (
              <div className="w-6 h-6 border-2 border-[#030B7D]/30 border-t-[#030B7D] rounded-full animate-spin" />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ProductCardCatalog({ eyebrow, title, description, products, showHero = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  const hashSlug = location.hash.slice(1);
  const activeSlug = products.some((product) => product.slug === hashSlug)
    ? hashSlug
    : null;

  const toggleActiveCard = (slug) => {
    navigate(
      {
        pathname: location.pathname,
        search: location.search,
        hash: activeSlug === slug ? '' : `#${slug}`
      },
      { replace: true, preventScrollReset: true }
    );
  };

  return (
    <main className={`min-h-screen bg-[#F8F9F7] pb-20 ${showHero ? '' : 'pt-28 sm:pt-32'}`}>
      {showHero && (
        <header className="relative mt-20 flex h-[220px] flex-col items-center justify-center overflow-hidden bg-[#F2F8FD] sm:h-[260px] md:h-[300px]">
          <img
            src={getAssetUrl('/hero.png')}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#1FA7A0]">
              {eyebrow}
            </p>
            <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-[#10233F] sm:text-[38px] md:text-[46px]">
              {title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-[#10233F] sm:text-base">
              {description}
            </p>
          </div>
        </header>
      )}

      <div className={`mx-auto max-w-[1120px] px-5 sm:px-8 ${showHero ? 'pt-12 sm:pt-16' : ''}`}>
        {!showHero && (
          <header className="mb-9 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#1FA7A0]">
              {eyebrow}
            </p>
            <h1 className="text-3xl font-bold text-[#10233F] sm:text-4xl">{title}</h1>
            <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-black sm:text-base">
              {description}
            </p>
          </header>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {products.map((product) => {
            const isActive = activeSlug === product.slug;
            const hasActiveCard = activeSlug !== null;

            return (
              <article
                id={product.slug}
                key={product.slug}
                className={`group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-xl bg-white transition-all duration-300 ${
                  isActive
                    ? 'z-20 border border-[#1FA7A0] shadow-[0_20px_50px_rgba(16,35,63,0.28)] lg:scale-[1.04]'
                    : hasActiveCard
                      ? 'opacity-60 shadow-[0_2px_10px_rgba(16,35,63,0.05)] lg:scale-[0.98]'
                      : 'shadow-[0_4px_20px_rgba(16,35,63,0.08)] hover:shadow-[0_10px_30px_rgba(16,35,63,0.16)]'
                }`}
              >
                <button
                  type="button"
                  aria-label={`Highlight ${product.title}`}
                  aria-pressed={isActive}
                  onClick={() => toggleActiveCard(product.slug)}
                  className="absolute inset-0 z-10 rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#1FA7A0]"
                />
              <div className="h-[190px] flex-shrink-0 overflow-hidden bg-slate-100 sm:h-[210px]">
                <img
                  src={getAssetUrl(product.image)}
                  alt={product.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-grow flex-col p-4 sm:p-5">
                <h2 className="text-base font-bold leading-snug text-[#10233F] sm:text-lg">
                  {product.title}
                </h2>
                <div className="mb-3 mt-2 h-[3px] w-8 rounded-full bg-[#1FA7A0] transition-all duration-300 group-hover:w-16" />
                <p className="mb-3 text-sm leading-5 text-slate-700">{product.description}</p>
                <ul className="mb-4 flex-grow space-y-1.5">
                  {product.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-sm leading-5 text-slate-700">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rotate-45 bg-[#1FA7A0]" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="relative z-20 inline-flex h-10 items-center justify-center rounded-md bg-[#10233F] px-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#1FA7A0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  Request a quote
                </Link>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}

function ChaosCatalog() {
  return (
    <ProductCardCatalog
      eyebrow="Chaos experiments"
      title="Chaos Study Systems"
      description="Explore nonlinear circuits and oscillators through these laboratory demonstrations."
      products={CHAOS_EXPERIMENTS}
      showHero
    />
  );
}

function CellSubstitutesCatalog() {
  return (
    <ProductCardCatalog
      eyebrow="Cell substitutes"
      title="Electronic Cell Substitutes"
      description="Explore laboratory cells used to demonstrate electrochemical principles and stable reference voltages."
      products={CELL_SUBSTITUTE_PRODUCTS}
      showHero
    />
  );
}

function UltrasonicCatalog() {
  return (
    <ProductCardCatalog
      eyebrow="Ultrasonic experiments"
      title="Ultrasonic Interferometer"
      description="Explore ultrasonic wave behavior and acoustic measurements through these laboratory demonstrations."
      products={ULTRASONIC_PRODUCTS}
    />
  );
}

export default function ProductPage({ title }) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [title]);

  const normalizedTitle = title ? title.toUpperCase() : "";

  if (['DIODE ZENER', 'DIODE CHARACTERISTICS'].includes(normalizedTitle)) {
    return null;
  }

  if (normalizedTitle === 'ULTRASONIC INTERFEROMETER') {
    return <UltrasonicCatalog />;
  }
  
  // List of all products that currently have detailed data in DecadeBoxesTemplate
  const detailedProducts = [
    "DECADE RESISTANCE BOX", 
    "DECADE CAPACITANCE BOX", 
    "INDUCTANCE COIL",
    "STANDARD RESISTOR",
    "STANDARD CAPACITOR",
    "MICHELSON INTERFEROMETER",
    "DIGITAL ULTRASONIC INTERFEROMETER",
    "ANALOG ULTRASONIC INTERFEROMETER",
    "HALL EFFECT",
    "LASER",
    "FIBRE OPTICS",
    "TRANSISTOR CHARACTERISTICS",
    "METER BRIDGE",
    "10 WIRE POTENTIOMETER",
    "DIODE ZENOTE",
    "DIODE ZENER",
    "DIODE CHARACTERISTICS",
    "ZENER DIODE",
    "PH METER",
    "CONDUCTIVITY",
    "DIGITAL POTENTIOMETER",
    "GAUSS METER",
    "EQUIPMENT",
    "MAGNETIC EQUIPMENT",
    "MAGNETIC ENVIRONMENT",
    "PLANCK CONSTANT",
    "DC POWER SUPPLIES",
    "ULTRASONIC INTERFEROMETER"
  ];
  
  const hasDetailedPage = detailedProducts.some(p => normalizedTitle.includes(p));
  
  if (hasDetailedPage) {
    return <DecadeBoxesTemplate title={normalizedTitle} />;
  }

  if (title === 'Our Products') {
    return <ProductsCatalog />;
  }

  if (normalizedTitle === 'CHAAOS' || normalizedTitle === 'CHAOS') {
    return <ChaosCatalog />;
  }

  if (normalizedTitle === 'ELECTRONIC CELL SUBSTITUTES') {
    return <CellSubstitutesCatalog />;
  }

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 pt-36 sm:pt-48 pb-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Decorative subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#030b7d08_1px,transparent_1px),linear-gradient(to_bottom,#030b7d08_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-4xl text-center flex flex-col items-center">
        {/* Dynamic Title Header */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-[#030B7D] tracking-tight mb-8">
          {title}
        </h1>
        
        <div className="w-24 h-1 bg-cyan-400 rounded-full mb-10" />
        
        <p className="text-slate-500 text-base md:text-lg max-w-2xl text-center mb-12">
          Detailed specifications and product information for {title} will be populated in this section.
        </p>

        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white border border-[#EEF0FB] shadow-sm hover:shadow-md text-[#030B7D] font-semibold hover:bg-slate-50 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
}

