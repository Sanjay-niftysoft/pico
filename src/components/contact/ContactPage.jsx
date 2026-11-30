import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Send, Navigation } from 'lucide-react';
import { sendMail } from '../../shared/api/sendMail';
const ADDRESS_LINES = [
  'Module 36, III Floor, Block II,',
  'SIDCO Electronic Complex, Industrial Estate,',
  'Guindy, Chennai - 600032',
];

const inputCls =
  'w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 ' +
  'focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 transition';
const labelCls = 'block text-sm font-semibold text-slate-700 mb-2';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', enquiry: '' });
  const [isSending, setIsSending] = useState(false);
  const [submitMessage, setSubmitMessage] = useState(null);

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
    document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setSubmitMessage(null);

    try {
      await sendMail({ formType: 'contact', ...formData });
      setSubmitMessage({ type: 'success', text: 'Your enquiry has been sent. We will be in touch soon.' });
      setFormData({ name: '', email: '', phone: '', enquiry: '' });
    } catch (error) {
      setSubmitMessage({ type: 'error', text: error.message });
    } finally {
      setIsSending(false);
    }
  };

  const directionsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Physics Instruments Co. SIDCO Electronic Complex Guindy Chennai');

  return (
    <div className="w-full bg-[#F4F7FD] text-[#101828] font-sans overflow-hidden pt-[72px] md:pt-[80px]">
      {/* SECTION 01 â€” HERO */}
      <section className="relative w-full py-10 lg:py-0 lg:h-[332px] flex items-center border-b border-[#EEF0FB] bg-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          {/* Desktop Image */}
          <img
            src={import.meta.env.BASE_URL + 'CONTACT PAGE.png'}
            alt="Contact Background"
            className="hidden sm:block w-full h-full object-cover object-[center_60%] lg:object-[right_60%]"
          />
          {/* Mobile Image */}
          <img
            src={import.meta.env.BASE_URL + 'MOBILEVIEW.png'}
            alt="Contact Background Mobile"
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
                <span className="text-[#030B7D]/80">Contact Us</span>
              </div>

              <div className="inline-flex items-center px-3 py-1 mb-3 text-[11px] sm:text-xs font-bold tracking-wide text-[#030B7D] border border-[#030B7D]/20 rounded-full bg-white/60 backdrop-blur-sm shadow-sm">
              <Mail className="w-3.5 h-3.5 mr-1.5" />
              CONTACT US
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-heading font-extrabold text-[#030B7D] tracking-tight mb-3 drop-shadow-sm">
              Get in Touch
            </h1>

            <div className="w-12 h-1 bg-[#1A2FD4] mb-4 rounded-full" />

            <p className="text-black text-sm sm:text-base lg:text-lg leading-relaxed font-medium drop-shadow-sm">
              Have questions about our scientific instruments or need <br className="hidden sm:block" />a custom quotation? Our team is ready to assist you.
            </p>

          </div>
        </div>
      </section>

      {/* SECTION 02 â€” FORM + DETAILS + MAP (new design) */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-8 lg:gap-10 items-stretch">
          {/* Form */}
          <div className="lg:col-span-3 flex flex-col bg-white rounded-3xl shadow-xl shadow-[#071A5C]/10 border border-slate-100 p-6 sm:p-10 reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071A5C]">Send an enquiry</h2>
            <p className="mt-2 text-slate-500">Fill in the details and our team will receive your enquiry by email.</p>

            <form onSubmit={handleSubmit} className="mt-8 flex flex-1 flex-col gap-6">

              <div>
                <label htmlFor="name" className={labelCls}>Full name</label>
                <input type="text" id="name" name="name" required autoComplete="name"
                  value={formData.name} onChange={handleChange} className={inputCls} placeholder="John Doe" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className={labelCls}>Email address</label>
                  <input type="email" id="email" name="email" required autoComplete="email"
                    value={formData.email} onChange={handleChange} className={inputCls} placeholder="john@example.com" />
                </div>
                <div>
                  <label htmlFor="phone" className={labelCls}>Phone number</label>
                  <input type="tel" id="phone" name="phone" required autoComplete="tel"
                    value={formData.phone} onChange={handleChange} className={inputCls} placeholder="+91 98765 43210" />
                </div>
              </div>

              <div className="flex flex-1 flex-col">
                <label htmlFor="enquiry" className={labelCls}>Your requirements</label>
                <textarea id="enquiry" name="enquiry" required rows={5}
                  value={formData.enquiry} onChange={handleChange} className={`${inputCls} flex-1 min-h-[8rem] resize-none`}
                  placeholder="Which instrument, how many units, and any specifications we should know about" />
              </div>

              {submitMessage && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${submitMessage.type === 'success' ? 'text-green-700' : 'text-red-600'}`}
                >
                  {submitMessage.text}
                </p>
              )}

              <button
                type="submit"
                disabled={isSending}
                className="w-full inline-flex justify-center items-center gap-2 px-8 py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl shadow-lg shadow-[#2563EB]/25 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Send className="w-5 h-5" />
                {isSending ? 'Sending...' : 'Send enquiry'}
              </button>
              <p className="text-xs text-center text-slate-500">
                Your enquiry will be sent securely to our team by email.
              </p>
            </form>
          </div>

          {/* Details + map */}
          <aside className="lg:col-span-2 space-y-6 reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 delay-200 ease-out">
            <div className="rounded-3xl bg-[#071A5C] text-white p-6 sm:p-8 shadow-xl shadow-[#071A5C]/20">
              <h2 className="text-xl font-bold">Contact information</h2>
              <p className="mt-2 text-white text-sm leading-relaxed">
                Precision laboratory instruments, with quick responses and dependable support.
              </p>

              <dl className="mt-6 divide-y divide-white/10">
                <div className="flex gap-4 py-5">
                  <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-white" />
                  <div>
                    <dt className="font-semibold">Visit us</dt>
                    <dd className="mt-1 text-sm text-white leading-relaxed">
                      {ADDRESS_LINES.map((l) => (
                        <span key={l} className="block">{l}</span>
                      ))}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-4 py-5">
                  <Phone className="w-5 h-5 mt-0.5 shrink-0 text-white" />
                  <div>
                    <dt className="font-semibold">Call us</dt>
                    <dd className="mt-1">
                      <a href="tel:+914443302775" className="text-sm text-white hover:underline transition">
                        +91 44 4330 2775
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-4 pt-5">
                  <Mail className="w-5 h-5 mt-0.5 shrink-0 text-white" />
                  <div>
                    <dt className="font-semibold">Email us</dt>
                    <dd className="mt-1">
                      <a href="mailto:pico@pico.in" className="text-sm text-white hover:underline transition">
                        pico@pico.in
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-3xl overflow-hidden bg-white border border-slate-100 shadow-xl shadow-[#071A5C]/10">
              <div className="h-64 sm:h-72">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.3420073431707!2d80.21451811114186!3d13.013879337252469!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52673f9135413d%3A0xc0ee688409295569!2sPhysics%20Instruments%20Co.!5e0!3m2!1sen!2sin!4v1724418403090!5m2!1sen!2sin"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" title="PICO office location map"
                />
              </div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-4 font-semibold text-[#2563EB] hover:bg-slate-50 transition"
              >
                <Navigation className="w-4 h-4" /> Get directions
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
