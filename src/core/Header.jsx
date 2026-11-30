import React, { useState, useEffect } from 'react';
import {
  Mail, Phone, MapPin, Menu, X, ArrowRight, ChevronDown, ChevronUp,
  Activity, Waves, CheckCircle, Box, BatteryCharging, FlaskConical, ChevronRight, Cpu
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../assets/images/logo.png';

const CHAOS_EXPERIMENTS = [
  { slug: 'chuas-chaos-circuit', name: "Chua's Chaos Circuit" },
  { slug: 'mlc-chaos-circuit', name: 'MLC Chaos Circuit' },
  { slug: 'chua-diode-characteristics', name: 'Chua Diode Characteristics' },
  { slug: 'lorenz-chaos-theory', name: 'Lorenz Chaos Theory' },
  { slug: 'chaotic-colpitts-oscillator', name: 'Chaotic Colpitts Oscillator' },
  { slug: 'chaotic-hartley-oscillator', name: 'Chaotic Hartley Oscillator' },
  { slug: 'chaotic-duffing-oscillator', name: 'Chaotic Duffing Oscillator' }
];

const CELL_SUBSTITUTES = [
  { slug: 'daniel-cell', name: 'Daniel Cell' },
  { slug: 'leclanche-cell', name: 'Leclanche Cell' },
  { slug: 'weston-cadmium-cell', name: 'Weston Cadmium Cell' }
];

const ULTRASONIC_ADDITIONS = [
  { name: 'Multi-frequency' },
  { name: 'Ultrasonic Acoustic Grating' }
];

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [dropdownTimeout, setDropdownTimeout] = useState(null);
  const location = useLocation();

  const handleMouseEnter = () => {
    if (dropdownTimeout) clearTimeout(dropdownTimeout);
    setShowDropdown(true);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      setShowDropdown(false);
    }, 200); // 200ms delay to prevent flickering
    setDropdownTimeout(timeout);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'ESPIN-NANO', path: '/espin-nano' },
    { name: 'Clients', path: '/clients' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className="w-full z-50">
      {/* Main Navigation Bar */}
      <div
        className={`w-full fixed top-0 left-0 transition-all duration-300 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 ${isSticky
          ? 'shadow-md py-3'
          : 'shadow-sm py-3.5 lg:py-4'
          }`}
      >
        <div className="w-full max-w-[1536px] mx-auto px-6 lg:px-10 flex justify-between items-center gap-8 xl:gap-16">
          
          {/* Logo Lockup */}
          <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center group">
            <img
              src={logoImg}
              alt="Physics Instruments Co."
              className="h-[54px] xs:h-[62px] sm:h-[72px] lg:h-[88px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-6 xl:gap-10">
            <ul className="flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;

                if (link.name === 'Products') {
                  return (
                    <li
                      key={link.path}
                      className="flex items-center group/prod py-4"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setShowDropdown(false)}
                        className={`font-heading text-sm font-bold uppercase tracking-wider whitespace-nowrap relative py-1.5 flex items-center group transition-colors duration-300 ${
                          isActive || showDropdown
                            ? 'text-[#030B7D]'
                            : 'text-[#030B7D]/85 hover:text-[#030B7D]'
                        }`}
                      >
                        {link.name}
                        <ChevronDown className={`ml-1 w-3.5 h-3.5 transition-transform duration-300 ${showDropdown ? 'rotate-180 text-[#030B7D]' : 'text-[#030B7D]/60'}`} />
                        <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#030B7D] transition-transform duration-300 origin-left ${
                          isActive || showDropdown ? 'scale-x-100' : 'scale-x-0'
                        }`}></span>
                      </Link>

                      {/* Redesigned Premium Mega Menu Dropdown */}
                      <div
                        onClick={() => setShowDropdown(false)}
                        className={`absolute top-[calc(100%-8px)] left-1/2 -translate-x-1/2 w-[min(1180px,calc(100vw-40px))] bg-white shadow-2xl rounded-2xl py-5 px-8 transition-all duration-250 ease-out before:content-[''] before:absolute before:-top-3 before:left-0 before:right-0 before:h-3 before:bg-transparent z-50 ${showDropdown
                          ? 'opacity-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 -translate-y-2 pointer-events-none'
                          }`}
                      >
                         <div className="grid grid-cols-3 gap-7 text-left">

                           {/* Column 1 */}
                           <div className="flex flex-col gap-4">

                             {/* CHAAOS */}
                             <div>
                               <Link to="/products?title=CHAAOS" onClick={() => setShowDropdown(false)} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                                 <Activity className="w-5 h-5 text-[#1C1C1C]" />
                                 <h5 className="font-heading text-base font-bold text-[#1C1C1C]">CHAOS</h5>
                               </Link>
                               <ul className="mt-2 flex flex-col gap-1.5 pl-8">
                                 {CHAOS_EXPERIMENTS.map((experiment) => (
                                   <li key={experiment.slug}>
                                     <Link
                                       to={`/products?title=CHAAOS#${experiment.slug}`}
                                       onClick={() => setShowDropdown(false)}
                                       className="text-xs font-medium text-[#2D2D2D] transition-colors hover:text-[#1FA7A0]"
                                     >
                                       {experiment.name}
                                     </Link>
                                   </li>
                                 ))}
                               </ul>
                             </div>

                             {/* Electronic Cell Substitutes */}
                             <div>
                               <Link to="/products?title=Electronic%20Cell%20Substitutes" onClick={() => setShowDropdown(false)} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                                 <BatteryCharging className="w-5 h-5 text-[#1C1C1C]" />
                                 <h5 className="font-heading text-base font-bold text-[#1C1C1C]">Electronic Cell Substitutes</h5>
                               </Link>
                               <ul className="mt-2 flex flex-col gap-1.5 pl-8">
                                 {CELL_SUBSTITUTES.map((cell) => (
                                   <li key={cell.slug}>
                                     <Link
                                       to={`/products?title=Electronic%20Cell%20Substitutes#${cell.slug}`}
                                       onClick={() => setShowDropdown(false)}
                                       className="text-xs font-medium text-[#2D2D2D] transition-colors hover:text-[#1FA7A0]"
                                     >
                                       {cell.name}
                                     </Link>
                                   </li>
                                 ))}
                               </ul>
                             </div>

                             {/* Ultrasonic Interferometer */}
                             <div>
                               <h5 className="mb-2 font-heading text-base font-bold text-[#1C1C1C]">
                                 Ultrasonic Interferometer
                               </h5>
                               <ul className="flex flex-col gap-1.5">
                                 {["Analog Ultrasonic Interferometer", "Digital Ultrasonic Interferometer"].map((item, idx) => (
                                   <li key={idx} className="group/item">
                                     <Link
                                       to={`/products?title=${encodeURIComponent(item)}`}
                                       onClick={() => setShowDropdown(false)}
                                       className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                                     >
                                       <Waves className="w-4 h-4 text-[#2D2D2D] group-hover/item:text-black transition-colors" />
                                       <span className="text-sm font-semibold text-[#2D2D2D] group-hover/item:text-black transition-colors">{item}</span>
                                     </Link>
                                   </li>
                                 ))}
                                 {ULTRASONIC_ADDITIONS.map((item) => (
                                   <li key={item.name} className="group/item">
                                     <Link
                                       to={`/products?title=${encodeURIComponent(item.name)}`}
                                       onClick={() => setShowDropdown(false)}
                                       className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                                     >
                                       <Waves className="w-4 h-4 text-[#2D2D2D] group-hover/item:text-black transition-colors" />
                                       <span className="text-sm font-semibold text-[#2D2D2D] group-hover/item:text-black transition-colors">{item.name}</span>
                                     </Link>
                                   </li>
                                 ))}
                               </ul>
                             </div>

                           </div>

                           {/* Column 2 */}
                           <div className="flex flex-col gap-4">

                             {/* Decade Boxes */}
                             <div>
                               <h5 className="font-heading text-base font-bold text-[#1C1C1C] mb-2">Decade Boxes</h5>
                               <ul className="flex flex-col gap-1.5">
                                 {["Decade Resistance Box", "Decade Capacitance Box", "Inductance Coil"].map((item, idx) => (
                                   <li key={idx} className="group/item">
                                     <Link
                                       to={`/products?title=${encodeURIComponent(item)}`}
                                       onClick={() => setShowDropdown(false)}
                                       className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                                     >
                                       <Box className="w-4 h-4 text-[#2D2D2D] group-hover/item:text-black transition-colors" />
                                       <span className="text-sm font-semibold text-[#2D2D2D] group-hover/item:text-black transition-colors">{item}</span>
                                     </Link>
                                   </li>
                                 ))}
                               </ul>
                             </div>

                             {/* Standards */}
                             <div>
                               <h5 className="font-heading text-base font-bold text-[#1C1C1C] mb-2">Standards</h5>
                               <ul className="flex flex-col gap-1.5">
                                 {["Standard Resistor", "Standard Capacitor"].map((item, idx) => (
                                   <li key={idx} className="group/item">
                                     <Link
                                       to={`/products?title=${encodeURIComponent(item.toUpperCase())}`}
                                       onClick={() => setShowDropdown(false)}
                                       className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                                     >
                                       <CheckCircle className="w-4 h-4 text-[#2D2D2D] group-hover/item:text-black transition-colors" />
                                       <span className="text-sm font-semibold text-[#2D2D2D] group-hover/item:text-black transition-colors">{item}</span>
                                     </Link>
                                   </li>
                                 ))}
                               </ul>
                             </div>

                             {/* Other Laboratories (Part 1) */}
                             <div>
                               <h5 className="font-heading text-base font-bold text-[#1C1C1C] mb-2">Other Laboratories</h5>
                               <ul className="flex flex-col gap-1.5">
                                 {[
                                   "Michelson Interferometer",
                                   "Hall Effect",
                                   "Laser",
                                   "Fibre Optics",
                                   "Diode Zenote",
                                   "Transistor Characteristics",
                                   "Sonometer",
                                   "Meter Bridge",
                                   "10 Wire Potentiometer",
                                 ].map((item, idx) => (
                                   <li key={idx} className="group/item">
                                     <Link
                                       to={`/products?title=${encodeURIComponent(item.toUpperCase())}`}
                                       onClick={() => setShowDropdown(false)}
                                       className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                                     >
                                       <FlaskConical className="w-4 h-4 text-[#2D2D2D] group-hover/item:text-black transition-colors" />
                                       <span className="text-sm font-semibold text-[#2D2D2D] group-hover/item:text-black transition-colors">{item}</span>
                                     </Link>
                                   </li>
                                 ))}
                               </ul>
                             </div>

                           </div>

                           {/* Column 3 */}
                           <div className="flex flex-col gap-4">
                             {/* Other Laboratories (Part 2) */}
                             <div>
                               <ul className="flex flex-col gap-1.5">
                                 {[
                                   "pH Meter",
                                   "Conductivity",
                                   "Digital Potentiometer",
                                   "Four Brode Apparatus",
                                   "Later dynamic (card.)",
                                   "Stephan Constant",
                                   "Strain Gauge",
                                   "Planck Constant",
                                   "Corno Apparatus",
                                   "Audio frequency oscillator",
                                   "DC power supplies",
                                   "Equipment",
                                   "Trainer Kids"
                                 ].map((item, idx) => (
                                   <li key={idx} className="group/item">
                                     <Link
                                       to={`/products?title=${encodeURIComponent(item.toUpperCase())}`}
                                       onClick={() => setShowDropdown(false)}
                                       className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                                     >
                                       <FlaskConical className="w-4 h-4 text-[#2D2D2D] group-hover/item:text-black transition-colors" />
                                       <span className="text-sm font-semibold text-[#2D2D2D] group-hover/item:text-black transition-colors">{item}</span>
                                     </Link>
                                   </li>
                                 ))}
                               </ul>
                             </div>
                           </div>

                         </div>
                      </div>

                    </li>
                  );
                }

                return (
                  <li key={link.path} className="flex items-center">
                    {link.external ? (
                      <a
                        href={link.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-heading text-sm font-bold uppercase tracking-wider whitespace-nowrap relative py-1.5 flex items-center group transition-colors duration-300 text-[#030B7D]/85 hover:text-[#030B7D]"
                      >
                        {link.name}
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#030B7D] transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100"></span>
                      </a>
                    ) : (
                      <Link
                        to={link.path}
                        className={`font-heading text-sm font-bold uppercase tracking-wider whitespace-nowrap relative py-1.5 flex items-center group transition-colors duration-300 ${
                          isActive ? 'text-[#030B7D]' : 'text-[#030B7D]/85 hover:text-[#030B7D]'
                        }`}
                      >
                        {link.name}
                        <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#030B7D] transition-transform duration-300 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}></span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA */}
            <Link
              to="/quote"
              className="ml-4 font-heading text-sm font-bold uppercase tracking-wider pl-5 pr-4 py-2.5 rounded-md transition-all duration-300 flex items-center justify-between gap-4 min-w-[155px] whitespace-nowrap text-white bg-[#030B7D] hover:bg-[#020860] hover:shadow-brand-glow shadow-sm group"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden p-2 transition-colors focus:outline-none text-[#030B7D] hover:text-[#020860] hover:bg-slate-100 rounded-md"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 bg-[#020637]/75 backdrop-blur-sm z-[45] transition-opacity duration-300 xl:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Nav Drawer — Dark Blue Theme */}
      <div
        className={`fixed top-0 right-0 w-[85vw] max-w-[340px] h-full bg-[#030B7D] text-white border-l border-white/10 z-[50] shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-350 xl:hidden overflow-y-auto ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-5 border-b border-white/15 mb-6">
            <div className="flex items-center gap-2.5">
              <img src={logoImg} alt="PICO Logo" className="h-8 w-auto object-contain brightness-0 invert" />
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all duration-200 focus:outline-none"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;

              if (link.name === 'Products') {
                return (
                  <li key={link.path} className="border-b border-white/10 pb-2">
                    <button
                      onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                      className={`w-full flex items-center justify-between font-heading text-sm font-bold py-2.5 px-3 rounded-lg transition-all duration-200 ${mobileProductsOpen
                        ? 'text-white bg-white/15 border-l-4 border-cyan-400'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                        }`}
                    >
                      <span>{link.name}</span>
                      {mobileProductsOpen ? <ChevronUp className="w-4 h-4 text-cyan-300" /> : <ChevronDown className="w-4 h-4 text-cyan-300" />}
                    </button>

                    {/* Expandable Accordion Menu */}
                    <div className={`overflow-hidden transition-all duration-300 ${mobileProductsOpen ? 'max-h-[60vh] overflow-y-auto mt-3 pl-1' : 'max-h-0'}`}>
                      <div className="flex flex-col gap-3 pr-1">



                        {/* Ultrasonic */}
                        <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                          <div className="flex items-center gap-2 mb-1.5">
                            <Waves className="w-3.5 h-3.5 text-cyan-300" />
                            <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">Ultrasonic Interferometer</p>
                          </div>
                          <ul className="flex flex-col gap-1.5 pl-1">
                            {["analog Ultrasonic Interferometer", "digital Ultrasonic Interferometer"].map((item, i) => (
                              <li key={i} className="flex items-center gap-1.5 py-0.5">
                                <ChevronRight className="w-2.5 h-2.5 text-cyan-400/60" />
                                <Link to={`/products?title=${encodeURIComponent(item)}`} onClick={() => setIsOpen(false)} className="text-sm font-medium uppercase text-white/80 hover:text-white transition-colors">{item}</Link>
                              </li>
                            ))}
                            {ULTRASONIC_ADDITIONS.map((item) => (
                              <li key={item.name} className="flex items-center gap-1.5 py-0.5">
                                <ChevronRight className="h-2.5 w-2.5 flex-shrink-0 text-cyan-400/60" />
                                <Link
                                  to={`/products?title=${encodeURIComponent(item.name)}`}
                                  onClick={() => setIsOpen(false)}
                                  className="text-sm font-medium uppercase text-white/80 transition-colors hover:text-white"
                                >
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Chaos */}
                        <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                          <Link to="/products?title=CHAAOS" onClick={() => setIsOpen(false)} className="flex items-center gap-2 mb-1.5 hover:opacity-80 transition-opacity">
                            <Activity className="w-3.5 h-3.5 text-cyan-300" />
                            <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">CHAOS</p>
                          </Link>
                          <ul className="flex flex-col gap-1.5 pl-1">
                            {CHAOS_EXPERIMENTS.map((experiment) => (
                              <li key={experiment.slug} className="flex items-center gap-1.5 py-0.5">
                                <ChevronRight className="h-2.5 w-2.5 flex-shrink-0 text-cyan-400/60" />
                                <Link
                                  to={`/products?title=CHAAOS#${experiment.slug}`}
                                  onClick={() => setIsOpen(false)}
                                  className="text-sm font-medium text-white/80 transition-colors hover:text-white"
                                >
                                  {experiment.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Cell Substitutes */}
                        <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                          <Link to="/products?title=Electronic%20Cell%20Substitutes" onClick={() => setIsOpen(false)} className="flex items-center gap-2 mb-1.5 hover:opacity-80 transition-opacity">
                            <BatteryCharging className="w-3.5 h-3.5 text-cyan-300" />
                            <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">Electronic Cell Substitutes</p>
                          </Link>
                          <ul className="flex flex-col gap-1.5 pl-1">
                            {CELL_SUBSTITUTES.map((cell) => (
                              <li key={cell.slug} className="flex items-center gap-1.5 py-0.5">
                                <ChevronRight className="h-2.5 w-2.5 flex-shrink-0 text-cyan-400/60" />
                                <Link
                                  to={`/products?title=Electronic%20Cell%20Substitutes#${cell.slug}`}
                                  onClick={() => setIsOpen(false)}
                                  className="text-sm font-medium text-white/80 transition-colors hover:text-white"
                                >
                                  {cell.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Decade Boxes */}
                        <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                          <Link to="/products?title=Decade%20Boxes" onClick={() => setIsOpen(false)} className="flex items-center gap-2 mb-1.5 hover:opacity-80 transition-opacity">
                            <Box className="w-3.5 h-3.5 text-cyan-300" />
                            <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">Decade Boxes</p>
                          </Link>

                          <ul className="flex flex-col gap-1.5 pl-1">
                            {["DECADE RESISTANCE BOX", "DECADE CAPACITANCE BOX", "INDUCTANCE COIL"].map((item, i) => (
                              <li key={i} className="flex items-center gap-1.5 py-0.5">
                                <ChevronRight className="w-2.5 h-2.5 text-cyan-400/60" />
                                <Link to={`/products?title=${encodeURIComponent(item)}`} onClick={() => setIsOpen(false)} className="text-sm font-medium uppercase text-white/80 hover:text-white transition-colors">{item}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Standards */}
                        <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                          <Link to="/products?title=Standards" onClick={() => setIsOpen(false)} className="flex items-center gap-2 mb-1.5 hover:opacity-80 transition-opacity">
                            <CheckCircle className="w-3.5 h-3.5 text-cyan-300" />
                            <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">Standards</p>
                          </Link>
                          <ul className="flex flex-col gap-1.5 pl-1">
                            {["STANDARD RESISTOR", "STANDARD CAPACITOR"].map((item, i) => (
                              <li key={i} className="flex items-center gap-1.5 py-0.5">
                                <ChevronRight className="w-2.5 h-2.5 text-cyan-400/60" />
                                <Link to={`/products?title=${encodeURIComponent(item)}`} onClick={() => setIsOpen(false)} className="text-sm font-medium uppercase text-white/80 hover:text-white transition-colors">{item}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>



                        {/* Other Labs */}
                        <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                          <Link to="/products?title=Other%20Laboratories" onClick={() => setIsOpen(false)} className="flex items-center gap-2 mb-1.5 hover:opacity-80 transition-opacity">
                            <FlaskConical className="w-3.5 h-3.5 text-cyan-300" />
                            <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">Other Laboratories</p>
                          </Link>
                          <ul className="flex flex-col gap-1.5 pl-1">
                            {[
                              "MICHELSON INTERFEROMETER",
                              "HALL EFFECT",
                              "LASER",
                              "FIBRE OPTICS",
                              "DIODE ZENOTE",
                              "TRANSISTOR CHARACTERISTICS",
                              "SONOMETER",
                              "METER BRIDGE",
                              "10 WIRE POTENTIOMETER",
                              "PH METER",
                              "CONDUCTIVITY",
                              "DIGITAL POTENTIOMETER",
                              "Four Brode Apparatus",
                              "Later dynamic (card.)",
                              "Stephan Constant",
                              "Strain Gauge",
                              "Planck Constant",
                              "Corno Apparatus",
                              "Audio frequency oscillator",
                              "DC power supplies",
                              "Equipment",
                              "DIODE ZENOTE",
                              "Trainer Kids"
                            ].map((item, i) => (
                              <li key={i} className="flex items-center gap-1.5 py-0.5">
                                <ChevronRight className="w-2.5 h-2.5 text-cyan-400/60" />
                                <Link to={`/products?title=${encodeURIComponent(item)}`} onClick={() => setIsOpen(false)} className="text-sm font-medium uppercase text-white/80 hover:text-white transition-colors">{item}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                      </div>
                    </div>
                  </li>
                );
              }

              return (
                <li key={link.path} className="border-b border-white/10 pb-2">
                  {link.external ? (
                    <a
                      href={link.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="font-heading text-sm font-bold block py-2.5 px-3 rounded-lg transition-all duration-200 text-white/90 hover:text-white hover:bg-white/10"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`font-heading text-sm font-bold block py-2.5 px-3 rounded-lg transition-all duration-200 ${isActive
                        ? 'text-white bg-white/15 border-l-4 border-cyan-400'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                        }`}
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/15 pt-6 mt-6">
          <Link
            to="/quote"
            onClick={() => setIsOpen(false)}
            className="w-full font-heading text-xs font-bold uppercase tracking-wider text-center text-[#030B7D] bg-white py-3.5 rounded-lg hover:bg-slate-100 transition-colors shadow-md flex items-center justify-center gap-2 font-bold"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <div className="text-sm text-white/80 flex flex-col gap-2 pl-1 font-medium">
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-cyan-400" />
              +91 44 43302775
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              pico@pico.in
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

// Quick filter helper to change FAQ label if needed
function faqNameFilter(name) {
  return name === 'FAQ' ? 'FAQs' : name;
}

