import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import contactHeroBg from '../../assets/images/contact_hero.jpg';

const testimonialsData = [
  {
    id: 1,
    name: "Dr. Sarah Jenkins",
    role: "Lead Researcher, BioTech Solutions",
    quote: "The precision and reliability of these instruments have completely transformed our laboratory workflows. The data consistency is simply unparalleled in the industry.",
    rating: 5,
    initials: "SJ",
    color: "bg-blue-600"
  },
  {
    id: 2,
    name: "Prof. Michael Chang",
    role: "Department of Physics, State University",
    quote: "We've been using their equipment for over a decade. The robust build quality and exceptional customer support make them our go-to partner for all scientific endeavors.",
    rating: 5,
    initials: "MC",
    color: "bg-indigo-600"
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "QA Director, PharmaCorp",
    quote: "Meeting stringent regulatory standards requires the best tools. Their instruments not only meet but exceed our expectations every single time.",
    rating: 5,
    initials: "ER",
    color: "bg-purple-600"
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    role: "Senior Material Scientist",
    quote: "The intuitive interfaces combined with cutting-edge measurement capabilities have significantly reduced our experimental setup times.",
    rating: 5,
    initials: "JW",
    color: "bg-teal-600"
  },
  {
    id: 5,
    name: "Anita Desai",
    role: "Head of R&D, AgriTech Innovations",
    quote: "Exceptional accuracy and repeatability. The software integration is seamless, making data analysis incredibly straightforward for our team.",
    rating: 4,
    initials: "AD",
    color: "bg-rose-600"
  },
  {
    id: 6,
    name: "Thomas MÃ¼ller",
    role: "Director of Engineering, AutoSpace",
    quote: "When testing aerospace components, there is zero room for error. We trust their equipment implicitly for our most critical quality control processes.",
    rating: 5,
    initials: "TM",
    color: "bg-orange-600"
  }
];

const StarIcon = ({ filled }) => (
  <svg 
    className={`w-5 h-5 ${filled ? 'text-yellow-400' : 'text-gray-300'}`} 
    fill="currentColor" 
    viewBox="0 0 20 20"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const Testimonials = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8', 'translate-y-4');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full bg-[#F4F7FD] text-[#101828] font-sans overflow-hidden pt-[72px] md:pt-[80px]">
      {/* SECTION 01 â€” HERO */}
      <section className="relative w-full py-10 lg:py-0 lg:h-[332px] flex items-center border-b border-[#EEF0FB] bg-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          {/* Desktop Image */}
          <img
            src={import.meta.env.BASE_URL + 'test.png'}
            alt="Testimonials Background"
            className="hidden sm:block w-full h-full object-cover object-[center_60%] lg:object-[right_60%]"
          />
          {/* Mobile Image */}
          <img
            src={import.meta.env.BASE_URL + 'MOBILEVIEW.png'}
            alt="Testimonials Background Mobile"
            className="block sm:hidden w-full h-full object-cover object-center"
          />
          {/* Gradient Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent lg:bg-gradient-to-r lg:from-white/80 lg:via-white/40 lg:to-transparent"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl text-left reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out">
            
                          <div className="flex items-center gap-2 text-[13px] font-bold text-[#030B7D] mb-4 drop-shadow-sm">
                <Link to="/" className="hover:text-[#1A2FD4] transition-colors">Home</Link>
                <span className="text-[#030B7D]/60">/</span>
                <span className="text-[#030B7D]/80">Testimonials</span>
              </div>

              <div className="inline-flex items-center px-3 py-1 mb-3 text-[11px] sm:text-xs font-bold tracking-wide text-[#030B7D] border border-[#030B7D]/20 rounded-full bg-white/60 backdrop-blur-sm shadow-sm">
              <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
              TESTIMONIALS
            </div>

            <h1 className="max-w-[520px] text-2xl sm:text-3xl md:text-4xl lg:text-[46px] lg:leading-[1.05] font-heading font-extrabold text-[#030B7D] tracking-tight mb-3 drop-shadow-sm">
              Advancing<br />Science.<br />Building Trust
            </h1>

            <div className="w-12 h-1 bg-[#1A2FD4] mb-4 rounded-full" />

          </div>
        </div>
      </section>

      {/* Main Testimonials Grid */}
      <section className="bg-[#f4f7ff] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonialsData.map((testimonial) => (
              <div 
                key={testimonial.id} 
                className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow duration-300 flex flex-col"
              >
                <div className="flex mb-6">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} filled={i < testimonial.rating} />
                  ))}
                </div>
                
                <p className="text-gray-600 text-lg italic mb-8 flex-grow leading-relaxed">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center space-x-4 mt-auto">
                  <div className={`w-12 h-12 rounded-full ${testimonial.color} text-white flex items-center justify-center font-bold text-lg shrink-0`}>
                    {testimonial.initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-20 px-6 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="bg-gradient-to-b from-[#14236a] to-[#0b1442] border border-blue-900/30 rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(11,20,66,0.3)] hover:border-blue-500/50 transition-all duration-300 group">
              <div className="w-16 h-16 rounded-2xl border border-blue-400/30 flex items-center justify-center mb-6 text-white group-hover:scale-110 group-hover:border-blue-400 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">65+</h3>
              <p className="text-cyan-400 font-bold tracking-widest text-sm uppercase">YEARS</p>
              <p className="text-white text-sm mt-4 font-light leading-relaxed">Pioneering scientific excellence and instrument reliability.</p>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-b from-[#14236a] to-[#0b1442] border border-blue-900/30 rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(11,20,66,0.3)] hover:border-blue-500/50 transition-all duration-300 group">
              <div className="w-16 h-16 rounded-2xl border border-blue-400/30 flex items-center justify-center mb-6 text-white group-hover:scale-110 group-hover:border-blue-400 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Since</h3>
              <p className="text-cyan-400 font-bold tracking-widest text-sm uppercase">1959</p>
              <p className="text-white text-sm mt-4 font-light leading-relaxed">A longstanding legacy of trust within the research community.</p>
            </div>

            {/* Card 3 */}
            <div className="bg-gradient-to-b from-[#14236a] to-[#0b1442] border border-blue-900/30 rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(11,20,66,0.3)] hover:border-blue-500/50 transition-all duration-300 group">
              <div className="w-16 h-16 rounded-2xl border border-blue-400/30 flex items-center justify-center mb-6 text-white group-hover:scale-110 group-hover:border-blue-400 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Academic &</h3>
              <p className="text-cyan-400 font-bold tracking-widest text-sm uppercase">RESEARCH</p>
              <p className="text-white text-sm mt-4 font-light leading-relaxed">Empowering discoveries and breakthroughs in top institutions.</p>
            </div>

            {/* Card 4 */}
            <div className="bg-gradient-to-b from-[#14236a] to-[#0b1442] border border-blue-900/30 rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(11,20,66,0.3)] hover:border-blue-500/50 transition-all duration-300 group">
              <div className="w-16 h-16 rounded-2xl border border-blue-400/30 flex items-center justify-center mb-6 text-white group-hover:scale-110 group-hover:border-blue-400 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Precision</h3>
              <p className="text-cyan-400 font-bold tracking-widest text-sm uppercase">ENGINEERING</p>
              <p className="text-white text-sm mt-4 font-light leading-relaxed">Uncompromising accuracy and quality in every single detail.</p>
            </div>
            
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-[#f4f7ff]">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-[#0b1442] to-blue-900 rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <div className="relative z-10 md:w-2/3 mb-8 md:mb-0 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              Looking for the Right Instrument for Your Laboratory?
            </h2>
            <p className="text-blue-200 text-lg md:pr-10">
              Whether you are establishing a new laboratory, upgrading existing equipment, or looking for a specialized experimental system, our team can help you identify the right instrumentation for your requirement.
            </p>
          </div>
          
          <div className="relative z-10 md:w-1/3 flex justify-center md:justify-end">
            <button className="bg-white text-[#0b1442] hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg shadow-lg transition-transform transform hover:-translate-y-1 w-full sm:w-auto">
              Contact Sales Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;

