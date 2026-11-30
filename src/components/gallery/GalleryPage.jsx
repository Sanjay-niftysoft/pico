import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ZoomIn, Camera } from 'lucide-react';

const images = [
  { id: 1, src: '1.png', alt: 'Gallery Image 1' },
  { id: 3, src: '3.png', alt: 'Gallery Image 3' },
  { id: 4, src: '4.png', alt: 'Gallery Image 4' }
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState(null);

  const getImgPath = (filename) => `${import.meta.env.BASE_URL}gallery/${filename}`;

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

  // Handle ESC key for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scrolling when lightbox is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedImage]);

  return (
    <div className="w-full bg-[#F4F7FD] text-[#101828] font-sans overflow-hidden pt-[72px] md:pt-[80px]">
      {/* SECTION 01 â€” HERO */}
      <section className="relative w-full py-10 lg:py-0 lg:h-[332px] flex items-center border-b border-[#EEF0FB] bg-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={import.meta.env.BASE_URL + 'gallery-banner.png'}
            alt="Gallery Background"
            className="w-full h-full object-cover object-[left_bottom] lg:object-right-top"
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
                <span className="text-[#030B7D]/80">Gallery</span>
              </div>

              <div className="inline-flex items-center px-3 py-1 mb-3 text-[11px] sm:text-xs font-bold tracking-wide text-[#030B7D] border border-[#030B7D]/20 rounded-full bg-white/60 backdrop-blur-sm shadow-sm">
              <Camera className="w-3.5 h-3.5 mr-1.5" />
              OUR GALLERY
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-heading font-extrabold text-[#030B7D] tracking-tight mb-3 drop-shadow-sm">
              Showcase of Excellence
            </h1>

            <div className="w-12 h-1 bg-[#1A2FD4] mb-4 rounded-full" />

            <p className="text-black text-sm sm:text-base lg:text-lg leading-relaxed font-medium drop-shadow-sm">
              Take a look at our state-of-the-art instruments and <br className="hidden sm:block" />the impact they're making worldwide.
            </p>

          </div>
        </div>
      </section>

      {/* SECTION 02 â€” GALLERY GRID */}
      <section className="py-16 lg:py-20 bg-[#F4F7FD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6 md:gap-8">
            {images.map((img, i) => (
              <div 
                key={img.id}
                className="group relative cursor-pointer rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 reveal-on-scroll opacity-0 translate-y-8 ease-out bg-white border border-gray-100 aspect-[4/3] flex items-center justify-center"
                style={{ transitionDelay: `${(i % 4) * 100}ms` }}
                onClick={() => setSelectedImage(img)}
              >
                <img 
                  src={getImgPath(img.src)} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#071A5C]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/90 p-4 rounded-full transform scale-50 group-hover:scale-100 transition-transform duration-300">
                    <ZoomIn className="w-6 h-6 text-[#071A5C]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03 â€” FINAL CTA */}
      <section className="py-16 md:py-24 bg-[#F4F7FD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out">
          <div className="bg-[#071A5C] rounded-2xl md:rounded-[2rem] p-8 sm:p-10 md:p-16 relative overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Decorative abstract elements */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#2563EB]/20 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-400/10 rounded-full blur-[50px] translate-y-1/3 -translate-x-1/4"></div>
            
            <div className="relative z-10 w-full lg:w-2/3 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
                Ready to Equip Your Lab?
              </h2>
              <p className="text-white text-base sm:text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Connect with our team to discuss your customized requirements and discover how our instruments can elevate your research.
              </p>
            </div>
            
            <div className="relative z-10 w-full lg:w-1/3 flex justify-center lg:justify-end">
              <Link 
                to="/contact" 
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 sm:py-5 bg-white text-[#071A5C] font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 text-base sm:text-lg whitespace-nowrap"
              >
                Go to Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-sm cursor-pointer transition-opacity duration-300"
            onClick={() => setSelectedImage(null)}
          ></div>
          
          {/* Close Button */}
          <button 
            className="absolute top-4 right-4 sm:top-8 sm:right-8 z-10 p-2 sm:p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>
          
          {/* Image Container */}
          <div className="relative z-10 max-w-5xl w-full max-h-[85vh] flex items-center justify-center animate-in fade-in zoom-in-95 duration-300">
            <img 
              src={getImgPath(selectedImage.src)} 
              alt={selectedImage.alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}

