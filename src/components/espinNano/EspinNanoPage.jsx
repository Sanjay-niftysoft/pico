import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const products = [
  {
    model: 'ESPIN-NANO V1',
    subtitle: 'Fundamental Electrospinning Platform',
    image: 'https://espinnano.com/assets/espin-1-9IibYTpk.png',
    description:
      'An ideal entry-level platform for fundamental nanofiber experimentation. Perfect for exploring basic parameters and establishing baseline fabrication protocols.',
    capabilities: [
      'High-voltage power supply',
      'Digital voltage/current measurement',
      'Syringe pumping system',
      'Adjustable spinning distance'
    ]
  },
  {
    model: 'ESPIN-NANO V2',
    subtitle: 'Enhanced Precision System',
    image: 'https://espinnano.com/assets/espin-2-DCw9Kp00.png',
    description:
      'Engineered for enhanced precision and multi-jet oriented research. Integrates advanced polymer pumps and controls to seamlessly fine-tune complex fiber morphology.',
    capabilities: [
      'Multi-jet configurations',
      'Enhanced precision control',
      'Advanced polymer pumps',
      'Safety interlocks'
    ]
  },
  {
    model: 'ESPIN-NANO V4',
    subtitle: 'Controlled Environment Platform',
    image: 'https://espinnano.com/assets/espin-4-D_K65DXt.png',
    description:
      'An advanced, fully controlled electrospinning environment with comprehensive automation. Tightly regulates temperature and humidity to guarantee high reproducibility.',
    capabilities: [
      'Temperature and humidity monitoring',
      'Automated process controls',
      'Configurable nozzles/spinnerets',
      'Motorized movement'
    ]
  },
  {
    model: 'ESPIN-NANO VFX',
    subtitle: 'Continuous Performance Configuration',
    image: 'https://espinnano.com/assets/epsinvfx-C4mhb-m1.png',
    description:
      'Bridges the gap between R&D and industrial manufacturing. Features sophisticated continuous-performance collection systems tailor-made for high-volume nanofiber scaling.',
    capabilities: [
      'Conveyor collection',
      'Roll-to-roll collection',
      'HMI / PLC control on advanced configurations',
      'High-throughput pumping'
    ]
  },
  {
    model: 'ESPIN-NANO VFX-N',
    subtitle: 'Advanced R&D Platform',
    image: 'https://espinnano.com/assets/epsinvfx-n-DsLZErzg.png',
    description:
      'The ultimate highly configurable platform for complex electrospinning. Offers complete environmental control for pioneering next-generation composite materials.',
    capabilities: [
      'Maximum configuration flexibility',
      'Complete environmental control options',
      'Advanced automation interface',
      'Emergency stop systems integrated'
    ]
  }
];

function EspinNanoProduct({ product, index }) {
  const productNumber = String(index + 1).padStart(2, '0');
  const imageOnLeft = index % 2 === 0;

  return (
    <article
      id={`espin-nano-${productNumber}`}
      className="grid scroll-mt-28 grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(16,35,63,0.08)] md:grid-cols-2"
      aria-labelledby={`espin-nano-title-${productNumber}`}
    >
      <div
        className={`order-1 flex h-[300px] items-center justify-center bg-[#F2F8FD] p-5 sm:h-[360px] md:h-[440px] md:p-8 ${
          imageOnLeft ? 'md:order-1' : 'md:order-2'
        }`}
      >
        <img
          src={product.image}
          alt={`${product.model} electrospinning system`}
          loading={index === 0 ? 'eager' : 'lazy'}
          className="h-full w-full object-contain"
        />
      </div>

      <div
        className={`order-2 flex flex-col justify-center p-6 text-left sm:p-8 lg:p-10 ${
          imageOnLeft ? 'md:order-2' : 'md:order-1'
        }`}
      >
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-[#1FA7A0]">
          Product {productNumber}
        </p>
        <h2
          id={`espin-nano-title-${productNumber}`}
          className="text-2xl font-extrabold tracking-tight text-[#10233F] sm:text-3xl"
        >
          {product.model}
        </h2>
        <h3 className="mt-2 text-lg font-semibold text-[#030B7D]">
          {product.subtitle}
        </h3>
        <p className="mt-4 leading-relaxed text-slate-700">
          {product.description}
        </p>

        <div className="mt-6">
          <h4 className="mb-3 text-base font-bold text-[#10233F]">
            Key Capabilities
          </h4>
          <ul className="grid gap-3 sm:grid-cols-2">
            {product.capabilities.map((capability) => (
              <li key={capability} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#1FA7A0]"
                />
                <span>{capability}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function EspinNanoPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-[#F2F8FD] pt-28 sm:pt-32">
        <img
          src={`${import.meta.env.BASE_URL}hero.png`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="relative z-10 mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-8 px-5 pb-10 sm:px-8 md:pb-14 lg:min-h-[560px] lg:grid-cols-2 lg:gap-12 lg:py-16">
          <div className="order-1 text-left">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#1FA7A0]">
              Precision Nanofiber Fabrication
            </p>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#10233F] sm:text-5xl lg:text-[3.5rem]">
              ESPIN-NANO Electrospinning Systems
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              Explore electrospinning platforms for fundamental nanofiber research, precision experiments, controlled environments, and continuous production.
            </p>
            <a
              href="https://espinnano.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-[#030B7D] px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#020860] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FA7A0] focus-visible:ring-offset-2"
            >
              Visit ESPIN-NANO Website
            </a>
          </div>

          <div className="order-2 flex h-[300px] items-center justify-center sm:h-[400px] lg:h-[480px]">
            <img
              src={products[0].image}
              alt="ESPIN-NANO V1 electrospinning system"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </section>

      <section
        id="espin-nano-models"
        className="mx-auto flex max-w-[1240px] scroll-mt-24 flex-col gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:gap-10 lg:px-8 lg:py-20"
        aria-label="ESPIN-NANO models"
      >
        {products.map((product, index) => (
          <EspinNanoProduct key={product.model} product={product} index={index} />
        ))}
      </section>
    </div>
  );
}
