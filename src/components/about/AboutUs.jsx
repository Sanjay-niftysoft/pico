import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Microscope,
  Award,
  BookOpen,
  Target,
  Settings,
  ShieldCheck,
  Building2,
  Users,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Heart,
  FileText,
  Smartphone,
  Settings2,
  LayoutGrid,
  Box,
  Monitor
} from 'lucide-react';

import heroBg from '../../assets/images/hero_lab_image.jpg';
import newHeroBg from '../../assets/images/about_us_hero.jpg';
import labDarkBg from '../../assets/images/physics_equipment.jpg';
import academicResearchBg from '../../assets/images/academic_research_bg.jpg';

const facilityImg = '/about-us-2.png';
const founderImg = '/about-us.png';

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

export const ProductBenefitsSection = () => {
  const features = [
    {
      title: '65+ Years of Experience',
      desc: 'Decades of trusted innovation and proven reliability in the scientific field.',
      icon: <Award className="w-5 h-5 sm:w-6 sm:h-6" />
    },
    {
      title: 'Research-Oriented',
      desc: 'Precision-driven equipment designed specifically for breakthrough research.',
      icon: <FlaskConical className="w-5 h-5 sm:w-6 sm:h-6" />
    },
    {
      title: 'Academic Foundation',
      desc: 'Rooted in deep scientific principles and advanced educational methodologies.',
      icon: <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
    },
    {
      title: 'Custom Solutions',
      desc: 'Bespoke scientific instruments uniquely engineered for custom applications.',
      icon: <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6" />
    }
  ];

  const borderClasses = [
    "border-b border-gray-200 md:border-r md:border-b", // 0: Top Left
    "border-b border-gray-200 md:border-b md:border-l-0", // 1: Top Right
    "border-b border-gray-200 md:border-b-0 md:border-r", // 2: Bottom Left
    "" // 3: Bottom Right
  ];

  return (
    <section className="py-10 md:py-12 bg-[#EAF2F9]" style={{ fontFamily: '"Poppins", sans-serif' }}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        <div className="bg-white rounded-[24px] lg:rounded-[32px] p-6 sm:p-10 lg:p-12 shadow-sm border border-gray-100 flex flex-col lg:flex-row gap-10 lg:gap-14 w-full">
          
          {/* Left Column */}
          <div className="w-full lg:w-[40%] flex flex-col justify-center">
            <div className="mb-4 sm:mb-5">
              <span className="text-[11px] sm:text-[12px] font-bold tracking-[0.15em] text-black uppercase">FEATURES</span>
              <div className="w-8 h-[2px] bg-[#2563EB] mt-1.5 sm:mt-2"></div>
            </div>
            
            <h2 className="text-[32px] sm:text-[38px] md:text-[46px] font-bold text-[#10233F] leading-[1.15] mb-4 sm:mb-5">
              Why People <span className="text-[#2563EB]">Choose Us?</span>
            </h2>
            
            <p className="text-black text-[14px] sm:text-[15px] leading-relaxed mb-6 lg:mb-8 font-medium">
              We provide highly reliable, precision-engineered scientific instruments backed by over six decades of industry expertise. Our commitment to quality ensures perfect results for your laboratory needs.
            </p>
            
            <div>
              <Link to="/contact" className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 bg-[#2563EB] text-white text-[13px] sm:text-[14px] font-bold tracking-wide rounded hover:bg-[#1D4ED8] transition-colors shadow-md hover:shadow-lg">
                GO TO ENQUIRY PAGE
              </Link>
            </div>
          </div>
          
          {/* Right Column (Grid) */}
          <div className="w-full lg:w-[60%] flex items-center">
            <div className="grid grid-cols-1 md:grid-cols-2 w-full">
              {features.map((feature, idx) => (
                <div key={idx} className={`py-6 md:p-6 lg:p-8 flex flex-col sm:flex-row gap-4 sm:gap-5 items-start ${borderClasses[idx]}`}>
                  <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-gray-200 flex items-center justify-center text-[#2563EB] bg-[#F8FAFC]">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#10233F] text-[18px] sm:text-[19px] mb-1.5">{feature.title}</h4>
                    <p className="text-black text-[13px] sm:text-[14px] leading-relaxed font-medium">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
        
      </div>
    </section>
  );
};

const HowItWorksSection = () => {
  const [index, setIndex] = useState(5); 
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const cards = [
    {
      id: '01',
      title: 'Create and Login',
      desc: 'Sign up on our platform and set up your account quickly. Access a unified dashboard where you can securely manage all your settings and essential tools in one place.',
      bg: 'bg-[#EAE4FB]', 
      borderColor: 'border-[#D9D0F5]'
    },
    {
      id: '02',
      title: 'Learn E-Commerce',
      desc: 'Dive into essential topics of online store operations, including customer service. Master the fundamentals of digital retail, inventory management, and proven growth strategies.',
      bg: 'bg-[#FEF5D9]', 
      borderColor: 'border-[#F8EAA6]'
    },
    {
      id: '03',
      title: 'Optimize Your Store',
      desc: 'Use our advanced tools to elevate your business. Learn how to design an engaging storefront, optimize your product listings, and implement data-driven marketing strategies.',
      bg: 'bg-[#E3FAFA]', 
      borderColor: 'border-[#BBECEB]'
    },
    {
      id: '04',
      title: 'Monitor Security Reports',
      desc: 'Our platform provides regular security reports for your products. Actively monitor these real-time analytics to detect potential threats early and ensure completely secure operations.',
      bg: 'bg-[#FBE4D8]', 
      borderColor: 'border-[#F5CBBB]'
    },
    {
      id: '05',
      title: 'Scale Your Business',
      desc: 'Leverage our actionable insights and powerful tools to expand your market reach. Automate your workflows, engage new audiences, and confidently grow your revenue seamlessly.',
      bg: 'bg-[#E3F2FD]', 
      borderColor: 'border-[#BBDEFB]'
    }
  ];

  const duplicatedCards = [...cards, ...cards, ...cards];

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIsTransitioning(true);
    setIndex(prev => prev + 1);
    setTimeout(() => setIsAnimating(false), 700);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIsTransitioning(true);
    setIndex(prev => prev - 1);
    setTimeout(() => setIsAnimating(false), 700);
  };

  useEffect(() => {
    if (index >= 10) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setIndex(5);
      }, 700);
      return () => clearTimeout(timeout);
    } else if (index <= 0) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setIndex(5);
      }, 700);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  useEffect(() => {
    let interval;
    if (!isHovered && !isAnimating) {
      interval = setInterval(() => {
        nextSlide();
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isHovered, isAnimating]);

  return (
    <section className="pt-20 pb-8 md:pt-28 md:pb-12 bg-white overflow-hidden flex flex-col items-center" style={{ fontFamily: '"Inter", "Manrope", "Plus Jakarta Sans", sans-serif' }}>
      <style>{`
        .how-it-works-track {
          --card-normal-width: 260px;
          --card-gap: 16px;
        }
        @media (min-width: 640px) {
          .how-it-works-track {
            --card-normal-width: 280px;
            --card-gap: 20px;
          }
        }
        @media (min-width: 1024px) {
          .how-it-works-track {
            --card-normal-width: 320px;
            --card-gap: 24px;
          }
        }
      `}</style>
      
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-14 flex flex-col md:flex-row justify-between items-start md:items-end">
        <div>
          <h2 className="text-[28px] sm:text-[32px] md:text-[44px] font-extrabold text-[#101027] mb-3 tracking-tight leading-tight">
            Discover How It Works
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 font-medium">Your Guide to Seamless Security</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-8 md:mt-0">
          <button 
            onClick={prevSlide}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#101027] text-white flex items-center justify-center hover:bg-[#2A2A42] transition-colors shadow-lg"
          >
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6 rotate-180" />
          </button>
          <button 
            onClick={nextSlide}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#101027] text-white flex items-center justify-center hover:bg-[#2A2A42] transition-colors shadow-lg"
          >
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>
      </div>

      <div 
        className="w-full max-w-[1400px] mx-auto pl-4 sm:pl-6 lg:pl-8 pb-8"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
      >
        <div 
          className="flex how-it-works-track"
          style={{
            transitionProperty: 'transform',
            transitionDuration: isTransitioning ? '700ms' : '0ms',
            transitionTimingFunction: 'cubic-bezier(0.65, 0, 0.35, 1)',
            transform: `translateX(calc(-1 * ${index} * (var(--card-normal-width) + var(--card-gap))))`,
            gap: 'var(--card-gap)'
          }}
        >
          {duplicatedCards.map((card, i) => {
            const isActive = i === index;
            return (
              <div 
                key={i}
                className={`flex-shrink-0 rounded-[28px] p-6 sm:p-8 md:p-10 border ${
                  isActive 
                    ? 'w-[85vw] sm:w-[420px] lg:w-[500px] opacity-100 shadow-[0_12px_40px_rgba(0,0,0,0.08)]' 
                    : 'w-[var(--card-normal-width)] opacity-100 hover:brightness-95 shadow-sm cursor-pointer'
                } ${card.bg} ${card.borderColor}`}
                style={{
                  transitionProperty: 'all',
                  transitionDuration: isTransitioning ? '700ms' : '0ms',
                  transitionTimingFunction: 'cubic-bezier(0.65, 0, 0.35, 1)',
                }}
                onClick={() => {
                  if (!isActive && !isAnimating) {
                    setIsTransitioning(true);
                    setIsAnimating(true);
                    setIndex(i);
                    setTimeout(() => setIsAnimating(false), 700);
                  }
                }}
              >
                <div className="flex items-center space-x-4 mb-5">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-500 border-[1.5px] ${
                    isActive ? 'border-[#101027] text-[#101027]' : 'border-[#101027] text-[#101027]'
                  }`}>
                    <span className="font-bold text-xl">{card.id.replace('0', '')}</span>
                  </div>
                  
                  <h3 className={`font-extrabold tracking-tight transition-all duration-500 ${
                    isActive ? 'text-[24px] md:text-[28px] text-[#101027]' : 'text-[20px] text-[#101027]'
                  }`}>
                    {card.title}
                  </h3>
                </div>
                
                <p className={`font-medium transition-all duration-500 ${
                  isActive ? 'text-[16px] md:text-[17px] text-black leading-relaxed' : 'text-[14px] text-black line-clamp-3'
                }`}>
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const AboutUs = () => {
  const [zoomImage, setZoomImage] = useState(null);
  
  // Simple scroll reveal observer
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-8');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach(el => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  return (
    <div className="w-full bg-white text-[#101828] font-sans overflow-hidden pt-[72px] md:pt-[80px]">

      {/* SECTION 01 — HERO */}
      <section className="relative w-full py-6 sm:py-10 lg:py-12 flex items-center border-b border-[#EEF0FB] bg-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={getAssetUrl('/about-us-banner copy.png')}
            alt="About Us Background"
            className="w-full h-full object-cover object-left lg:object-right"
          />
          {/* Gradient Overlay for better text readability on mobile and tablet */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent lg:bg-none"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl text-left reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out">
            
            <div className="flex items-center gap-2 text-[13px] font-bold text-[#030B7D] mb-4 drop-shadow-sm">
              <Link to="/" className="hover:text-[#1A2FD4] transition-colors">Home</Link>
              <span className="text-[#030B7D]/60">/</span>
              <span className="text-[#030B7D]/80">About Us</span>
            </div>
            
            <div className="inline-flex items-center px-4 py-1.5 mb-6 text-xs sm:text-sm font-bold tracking-wide text-[#030B7D] border border-[#030B7D]/20 rounded-full bg-white/60 backdrop-blur-sm shadow-sm">
              <Settings className="w-4 h-4 mr-2" />
              ESTABLISHED 1959
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-[#030B7D] tracking-tight mb-5 drop-shadow-sm">
              About Us
            </h1>

            <div className="w-16 h-1.5 bg-[#1A2FD4] mb-6 rounded-full" />

            <p className="text-black text-base sm:text-lg leading-relaxed font-medium drop-shadow-sm">
              Building a brighter future through quality scientific <br className="hidden sm:block" />instruments for education, research and innovation.
            </p>

          </div>
        </div>
      </section>

      {/* SECTION 02 — WHO WE ARE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <div className="reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out">
              <span className="text-sm font-bold text-[#2563EB] tracking-wider uppercase mb-3 block">
                WHO WE ARE
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#071A5C] mb-6 leading-tight">
                A Legacy Built on<br />Precision & Purpose
              </h2>
              <p className="text-black text-base sm:text-lg mb-6 leading-relaxed">
                Physics Instruments Co. was established in 1959 by Prof. T. Krishnamurthi, following his distinguished academic career as a Professor of Physics at Presidency College, Madras. What began with a vision to support educational institutions and research scholars has grown into a long-standing scientific instrumentation company serving academic, research, and industrial requirements.
              </p>
              <p className="text-black text-base sm:text-lg leading-relaxed font-medium">
                For over six decades, we have focused on one fundamental principle — Reliable instruments create better experiments, and better experiments create better discoveries.
              </p>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 delay-200 ease-out cursor-pointer group" onClick={() => setZoomImage(getAssetUrl(facilityImg))}>
              <img
                src={getAssetUrl(facilityImg)}
                alt="Physics Instruments Co. Facility"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 border-4 border-white/20 rounded-2xl"></div>
            </div>
          </div>

          {/* 4 Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 delay-300 ease-out">
            {[
              { title: "65+", subtitle: "Years", text: "Serving Education\n& Research", icon: <Award className="w-8 h-8 text-white" /> },
              { title: "Since", subtitle: "1959", text: "Legacy of Scientific\nInstrumentation", icon: <Building2 className="w-8 h-8 text-white" /> },
              { title: "Academic &", subtitle: "Research", text: "Focused Solutions", icon: <BookOpen className="w-8 h-8 text-white" /> },
              { title: "Precision", subtitle: "Engineering", text: "Built for Reliable\nExperiments", icon: <Settings className="w-8 h-8 text-white" /> },
            ].map((stat, i) => (
              <div key={i} className="group relative bg-gradient-to-b from-[#071A5C] to-[#1A2FD4] rounded-[2rem] p-6 sm:p-8 flex flex-col items-center text-center shadow-[0_10px_30px_rgba(7,26,92,0.2)] hover:shadow-[0_25px_50px_rgba(7,26,92,0.5)] border border-[#2563EB]/30 transform hover:-translate-y-4 hover:scale-105 hover:z-10 transition-all duration-500 overflow-hidden">
                {/* Decorative glow inside */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <div className="w-20 h-20 bg-white/10 backdrop-blur-sm border border-white/20 rounded-[1.2rem] flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-white/20 transition-all duration-500">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-extrabold text-white leading-none mb-2 drop-shadow-md">{stat.title}</h3>
                <h4 className="text-lg font-bold text-cyan-300 mb-4 uppercase tracking-wider">{stat.subtitle}</h4>
                <p className="text-blue-100 font-medium whitespace-pre-line text-sm relative z-10">{stat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03 — FOUNDER */}
      <section className="pt-16 pb-4 md:pt-24 md:pb-8 bg-[#071A5C] relative overflow-hidden" style={{ fontFamily: 'Poppins, sans-serif' }}>
        <style>{`
          @keyframes orbit-spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes orbit-spin-reverse {
            from { transform: rotate(360deg); }
            to { transform: rotate(0deg); }
          }
          @keyframes float-subtle {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          @keyframes pulse-glow {
            0%, 100% { opacity: 0.15; transform: scale(1); }
            50% { opacity: 0.3; transform: scale(1.05); }
          }
          .animate-orbit-spin {
            animation: orbit-spin 30s linear infinite;
          }
          .animate-orbit-spin-reverse {
            animation: orbit-spin-reverse 35s linear infinite;
          }
          .animate-float-subtle {
            animation: float-subtle 6s ease-in-out infinite;
          }
          .animate-float-delayed {
            animation: float-subtle 7s ease-in-out infinite;
            animation-delay: 1s;
          }
          .animate-float-delayed-2 {
            animation: float-subtle 5s ease-in-out infinite;
            animation-delay: 2s;
          }
          .animate-pulse-glow {
            animation: pulse-glow 5s ease-in-out infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .animate-orbit-spin, .animate-orbit-spin-reverse, .animate-float-subtle, .animate-float-delayed, .animate-float-delayed-2, .animate-pulse-glow {
              animation: none !important;
              transform: none !important;
            }
          }
        `}</style>

        {/* Deep blue gradient background for premium feel */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#030921] via-[#071A5C] to-[#1A2FD4] z-0 opacity-80"></div>
        {/* Subtle radial gradients behind left image */}
        <div className="absolute top-1/2 left-0 md:left-[10%] -translate-y-1/2 w-[600px] h-[600px] bg-cyan-400/20 rounded-full blur-[100px] pointer-events-none z-0"></div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* LEFT SIDE — CREATIVE CIRCULAR DESIGN */}
          <div className="w-full md:w-[45%] flex justify-center items-center relative order-1 md:order-none py-8 md:py-0">
            <div className="relative w-[min(82vw,330px)] h-[min(82vw,330px)] md:w-[360px] md:h-[360px] lg:w-[460px] lg:h-[460px] xl:w-[520px] xl:h-[520px] flex justify-center items-center">
                   {/* Soft blue outer glow */}
              <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-3xl animate-pulse-glow"></div>
              


              {/* Single thin blue orbital ring */}
              <div className="absolute inset-[-10%] rounded-full border border-white/20 animate-orbit-spin"></div>

              {/* Main floating container */}
              <div className="relative w-full h-full rounded-full animate-float-subtle group z-10">
                {/* Founder Image */}
                <div className="w-full h-full rounded-full border-[6px] lg:border-[8px] border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.3)] overflow-hidden transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:shadow-[0_15px_50px_rgba(0,0,0,0.4)] bg-gradient-to-b from-blue-50 to-[#E8F0FE]">
                  <img
                    src={getAssetUrl(founderImg)}
                    alt="Our Founder"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Legacy Badge */}
                <div className="absolute -bottom-[2%] -left-[2%] md:-bottom-[5%] md:-left-[5%] w-[130px] h-[130px] md:w-[150px] md:h-[150px] lg:w-[170px] lg:h-[170px] bg-[#2563EB] rounded-full flex flex-col items-center justify-center p-3 md:p-4 shadow-[0_15px_30px_rgba(0,0,0,0.3)] z-20 animate-float-delayed hover:-translate-y-1.5 transition-transform duration-300 cursor-default">
                  <BookOpen className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-white mb-2" strokeWidth={1.5} />
                  <span className="text-white text-[10px] md:text-[11px] lg:text-[12px] font-medium text-center leading-[1.3] tracking-wide">
                    A Legacy<br />of Knowledge<br />and Service
                  </span>
                  <div className="w-6 h-[1px] bg-white/50 mt-2 lg:mt-3"></div>
                </div>

                {/* Inspiring Generations Badge */}
                <div className="absolute top-[2%] -right-[2%] md:top-[5%] md:-right-[5%] w-[90px] h-[90px] md:w-[100px] md:h-[100px] lg:w-[120px] lg:h-[120px] bg-white rounded-full flex flex-col items-center justify-center p-2 shadow-[0_10px_25px_rgba(0,0,0,0.2)] z-20 animate-float-delayed-2 hover:-translate-y-1 transition-transform duration-300 cursor-default">
                  <GraduationCap className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-[#2563EB] mb-1" strokeWidth={1.5} />
                  <span className="text-[#071A5C] text-[9px] md:text-[10px] lg:text-[11px] font-semibold text-center leading-tight">
                    Inspiring<br />Generations
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE — DO NOT CHANGE DESIGN SIGNIFICANTLY */}
          <div className="w-full md:w-[55%] flex flex-col justify-center order-2 md:order-none z-10">
            <div className="reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out text-left">
              
              {/* OUR FOUNDER label */}
              <div className="flex items-center space-x-4 mb-4 md:mb-5">
                <span className="text-xs md:text-sm font-bold tracking-[0.2em] text-cyan-400 uppercase">
                  OUR FOUNDER
                </span>
                <div className="w-12 md:w-16 h-[1.5px] bg-cyan-400"></div>
              </div>
              
              {/* Main Heading */}
              <h2 className="text-[28px] sm:text-[34px] md:text-[42px] lg:text-[52px] xl:text-[60px] font-serif font-extrabold text-white mb-5 lg:mb-6 leading-[1.1] max-w-[650px]">
                Founded on Knowledge,<br />Driven by Scientific Curiosity
              </h2>
              
              {/* Description */}
              <p className="text-blue-100 text-[14px] sm:text-[15px] lg:text-[17px] mb-8 leading-[1.6] max-w-[650px] font-normal">
                Physics Instruments Co. was founded in 1959 by Prof. T. Krishnamurthi, following his career as a Professor of Physics at Presidency College, Madras. His academic background and understanding of experimental physics shaped the company's early focus on developing useful and dependable scientific instruments for educational institutions and researchers.
              </p>
              
              {/* Premium Quote Card */}
              <div className="bg-white rounded-2xl p-6 lg:p-8 mb-8 lg:mb-10 shadow-[0_10px_30px_rgba(0,0,0,0.2)] flex items-center max-w-[650px] relative overflow-hidden group hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 hover:-translate-y-1">
                {/* Left accent line */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-cyan-400 via-blue-400 to-[#2563EB] group-hover:w-2 transition-all duration-300"></div>
                
                <div className="relative z-10 pl-2 md:pl-3">
                  <p className="text-[#071A5C] text-[16px] sm:text-[18px] lg:text-[20px] font-medium italic leading-relaxed">
                    Supporting scientific learning through dependable instrumentation.
                  </p>
                </div>
              </div>

              

            </div>
          </div>

        </div>
      </section>

      {/* SECTION 04 — MISSION, VISION & VALUES (Modern Services Style) */}
      <section className="pt-8 pb-20 md:pt-12 md:pb-24 bg-[#F4F7FD] overflow-hidden" style={{ fontFamily: '"Inter", "Manrope", "Plus Jakarta Sans", sans-serif' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-16 reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#101027] text-center md:text-left tracking-tight">Mission, Vision & Values</h2>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out">
          <div className="flex overflow-x-auto lg:overflow-visible snap-x snap-mandatory pt-8 pb-12 -mx-4 px-4 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-3 lg:gap-8 hide-scrollbar gap-6 lg:pb-8">
            {[
              {
                id: "01",
                title: "Our Mission",
                icon: <Target className="w-6 h-6 text-white" />,
                desc: "To provide high-quality, reliable, and precision-engineered scientific instruments that support education, experimentation, and research.",
                services: [
                  "Fostering innovation",
                  "Advancing scientific knowledge",
                  "Empowering researchers",
                  "Precision engineering"
                ]
              },
              {
                id: "02",
                title: "Our Vision",
                icon: <Microscope className="w-6 h-6 text-white" />,
                desc: "To contribute to scientific advancement by making precision instrumentation accessible, practical, and dependable for institutions.",
                services: [
                  "Promoting innovation",
                  "Supporting quality education",
                  "Accurate experimentation",
                  "Scientific excellence"
                ]
              },
              {
                id: "03",
                title: "Our Values",
                icon: <ShieldCheck className="w-6 h-6 text-white" />,
                desc: "We uphold the highest standards in every instrument we build and every relationship we forge across the industry.",
                services: [
                  "Precision",
                  "Reliability",
                  "Innovation",
                  "Integrity",
                  "Academic Support"
                ]
              }
            ].map((card, i) => (
              <div 
                key={i} 
                className="group relative min-w-[280px] w-[85vw] sm:w-[340px] lg:w-auto snap-center flex-shrink-0 transition-all duration-500 hover:-translate-y-[8px]"
              >
                {/* The Card Shape */}
                <div 
                  className="bg-white rounded-[24px] p-6 sm:p-8 md:p-10 h-full flex flex-col transition-all duration-500 border border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.06)] group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
                >
                  {/* Icons & Title row */}
                  <div className="flex items-center space-x-4 mb-6">
                    {/* Purple Icon */}
                    <div className="w-14 h-14 shrink-0 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7E22CE] flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:shadow-indigo-500/30">
                      {card.icon}
                    </div>
                    {/* Title without number */}
                    <h3 className="text-[22px] md:text-[24px] font-extrabold text-[#101027] tracking-tight">
                      {card.title}
                    </h3>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-[2px] bg-[#E5E7EB] mb-6 group-hover:bg-[#4F46E5]/20 transition-colors duration-500"></div>

                  {/* Description */}
                  <p className="text-[15px] md:text-[16px] text-[#101027] leading-relaxed mb-6 font-medium">
                    "{card.desc}"
                  </p>

                  {/* Services/Features List */}
                  {card.services && card.services.length > 0 && (
                    <ul className="space-y-3">
                      {card.services.map((service, j) => (
                        <li key={j} className="text-[14px] md:text-[15px] text-[#101027] font-bold flex items-center">
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#7E22CE] mr-3 shadow-sm"></div>
                          {service}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global style for hiding scrollbar in horizontal lists if not already present */}
        <style dangerouslySetInnerHTML={{__html: `
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}} />
      </section>


      {/* SECTION 06 — RESEARCH & ACADEMIC COLLABORATION */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={academicResearchBg}
            alt="Laboratory Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#071A5C]/75"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <span className="text-sm font-bold text-white tracking-wider uppercase mb-3 block">RESEARCH & ACADEMIC COLLABORATION</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Supporting Learning.<br />Enabling Research.
            </h2>
            <p className="text-white text-lg mb-8 leading-relaxed">
              Our instruments support students, researchers, and professionals across a wide range of scientific and educational environments.
            </p>
            <Link to="/products" className="inline-flex justify-center items-center px-8 py-3 bg-white text-[#071A5C] font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg">
              LEARN MORE
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { 
                title: "EDUCATIONAL INSTITUTIONS", 
                desc: "Enhancing laboratory education by providing students with hands-on, practical learning experiences using industry-standard equipment.", 
                icon: <GraduationCap /> 
              },
              { 
                title: "UNIVERSITIES", 
                desc: "Empowering undergraduate, postgraduate, and doctoral programs with sophisticated instruments designed for advanced academic research.", 
                icon: <Building2 /> 
              },
              { 
                title: "RESEARCH LABORATORIES", 
                desc: "Delivering highly specialized, precision-engineered equipment tailored to support groundbreaking experimental research methodologies.", 
                icon: <FlaskConical /> 
              },
              { 
                title: "SCIENTIFIC ORGANIZATIONS", 
                desc: "Providing robust, scalable instrumentation solutions designed to meet the rigorous demands of complex scientific applications.", 
                icon: <Users /> 
              }
            ].map((card, i) => (
              <div key={i} className="group relative bg-white/10 backdrop-blur-md border border-white/20 p-6 sm:p-8 rounded-[2rem] hover:bg-white cursor-pointer transition-all duration-500 reveal-on-scroll opacity-0 translate-y-8 ease-out shadow-lg hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] transform hover:-translate-y-2 overflow-hidden" style={{ transitionDelay: `${i * 100}ms` }}>
                {/* Highlight Sweep */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out"></div>
                
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-14 h-14 shrink-0 rounded-[1.2rem] bg-white/20 group-hover:bg-[#2563EB] flex items-center justify-center text-white transition-all duration-500 shadow-inner group-hover:shadow-xl group-hover:scale-110">
                    {card.icon}
                  </div>
                  <h3 className="text-[17px] sm:text-[19px] font-bold text-white group-hover:text-[#071A5C] leading-snug transition-colors duration-500">
                    {card.title}
                  </h3>
                </div>
                <p className="text-blue-100 group-hover:text-black text-[14px] sm:text-[15px] leading-relaxed transition-colors duration-500 font-medium">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — HOW IT WORKS */}
      <HowItWorksSection />

      {/* SECTION 08 — PRODUCT BENEFITS */}
      <ProductBenefitsSection />

      {/* SECTION 09 — COMPANY JOURNEY */}
      <section className="pt-12 pb-8 md:pt-16 md:pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out">
          <span className="text-sm font-bold text-[#2563EB] tracking-wider uppercase mb-3 block text-center md:text-left">OUR JOURNEY</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#071A5C] mb-16 text-center md:text-left">More Than 65 Years<br />of Scientific Instrumentation</h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute top-[23px] left-0 right-0 h-0.5 bg-blue-100"></div>

            <div className="flex flex-col md:flex-row gap-8 md:gap-4 relative z-10">
              {[
                { year: "1959", title: "Physics Instruments\nCo. Founded", desc: "Established by\nProf. T. Krishnamurthi." },
                { year: "1960s–1980s", title: "Growing Academic Reach", desc: "Expanded support for\neducational institutions\nand laboratories." },
                { year: "1990s–2000s", title: "Expanding Product\nPortfolio", desc: "Introduced solutions across\nmultiple experimental areas." },
                { year: "2010s", title: "Specialized\nInstrumentation", desc: "Expanded capabilities in\nadvanced experimental." },
                { year: "TODAY", title: "Continuing the Legacy", desc: "Serving education,\nresearch and scientific\nexperimentation." }
              ].map((item, i) => (
                <div key={i} className="flex-1 flex flex-row md:flex-col items-start md:items-center text-left md:text-center group">
                  <div className="md:hidden w-1 bg-blue-100 h-full absolute left-[23px] -z-10 top-10"></div>
                  <div className="w-12 h-12 flex-shrink-0 rounded-full bg-white border-4 border-blue-100 flex items-center justify-center font-bold text-[#0B3F91] text-xs shadow-sm group-hover:border-[#2563EB] transition-colors duration-300 z-10 mb-0 md:mb-6 mr-6 md:mr-0">
                    <div className="w-3 h-3 rounded-full bg-[#071A5C] group-hover:bg-[#2563EB] transition-colors duration-300"></div>
                  </div>
                  <div>
                    <div className="font-bold text-[#2563EB] mb-2">{item.year}</div>
                    <h4 className="font-bold text-[#071A5C] text-[15px] leading-snug whitespace-pre-line mb-3">{item.title}</h4>
                    <p className="text-black text-base whitespace-pre-line">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — FINAL CTA */}
      <section className="pt-8 pb-16 md:pt-12 md:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out">
          <div className="bg-gradient-to-br from-[#030921] via-[#071A5C] to-[#1A2FD4] rounded-[2rem] md:rounded-[3rem] p-8 sm:p-12 md:p-20 relative overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-10 md:gap-12 border border-blue-500/20">
            {/* Premium Animated Background Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#2563EB]/40 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 animate-pulse duration-1000"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-400/20 rounded-full blur-[70px] translate-y-1/3 -translate-x-1/4"></div>
            
            {/* Interactive Grid overlay */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            
            {/* Text Content */}
            <div className="relative z-10 w-full lg:w-2/3 text-center lg:text-left">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
                Looking for the Right Instrument for Your Laboratory?
              </h2>
              <p className="text-blue-100 text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Whether you are setting up a new laboratory, upgrading existing equipment, or looking for a specialized experimental system, our team can help you identify the right instrumentation for your requirement.
              </p>
            </div>
            
            {/* Action Button */}
            <div className="relative z-10 w-full lg:w-1/3 flex justify-center lg:justify-end">
              <Link 
                to="/contact" 
                className="group w-full sm:w-auto inline-flex justify-center items-center px-10 py-5 bg-white text-[#071A5C] font-extrabold rounded-2xl hover:bg-gray-50 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] hover:-translate-y-2 text-lg sm:text-xl"
              >
                Go to Contact Page
                <ArrowRight className="w-6 h-6 ml-3 transform group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ZOOM MODAL */}
      {zoomImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 cursor-zoom-out transition-opacity duration-300"
          onClick={() => setZoomImage(null)}
        >
          <img 
            src={zoomImage} 
            alt="Zoomed" 
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};

export default AboutUs;
