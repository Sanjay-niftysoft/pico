import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle2, Phone, Mail, MapPin, MessageCircle, Award, Globe, GraduationCap, FileText } from 'lucide-react';
import heroBg from '../../assets/images/contact_hero.jpg'; // Reusing contact hero for quote page
import { sendMail } from '../../shared/api/sendMail';

const WHATSAPP_NUMBER = '914443302775';

const POPULAR = [
  'CHAAOS',
  'Ultrasonic Interferometer',
  'Decade Boxes',
  'Standards',
  'Electronic Cell Substitutes',
];

const WHY_PICO = [
  { icon: Award, title: 'Manufacturing since 1959', text: 'Over six decades of making scientific and physics instruments.' },
  { icon: GraduationCap, title: 'Trusted by top institutes', text: 'Supplying educational, research and laboratory users, including the IITs.' },
  { icon: Globe, title: 'Supplied in India and abroad', text: 'We manufacture and export, so enquiries from any country are welcome.' },
];

const STEPS = [
  { title: 'Send your request', text: 'Fill in the form with the instrument and quantity you need.' },
  { title: 'We review it', text: 'Our team checks your requirements and prepares the right solution.' },
  { title: 'You get your quote', text: 'We contact you with pricing and next steps.' },
];

const inputCls =
  'w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/50 focus:border-[#2563EB] bg-gray-50/50 transition';
const labelCls = 'block text-sm font-semibold text-black mb-2';
const headingCls = 'text-xl sm:text-2xl font-bold text-[#071A5C] mb-6 pb-2 border-b border-gray-100';

const emptyForm = {
  fullName: '', company: '', email: '', phone: '', country: '', city: '',
  interest: '', productName: '', productCode: '', quantity: '', requiredBy: '',
  requirements: '',
};

export default function QuotePage() {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'file') {
      setFormData({ ...formData, file: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setSubmitError('');

    try {
      await sendMail({ formType: 'quote', ...formData });
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setFormData(emptyForm);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="w-full bg-[#F4F7FD] text-[#101828] font-sans pt-[72px] md:pt-[80px]">

      {/* 1. HERO SECTION */}
      <section className="relative w-full py-10 lg:py-0 lg:h-[332px] flex items-center border-b border-[#EEF0FB] bg-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={import.meta.env.BASE_URL + 'ENQUIRY.png'}
            alt="Quote Background"
            className="w-full h-full object-cover object-[0%_60%] lg:object-[100%_60%]"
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
                <span className="text-[#030B7D]/80">Request Quote</span>
              </div>

              <div className="inline-flex items-center px-3 py-1 mb-3 text-[11px] sm:text-xs font-bold tracking-wide text-[#030B7D] border border-[#030B7D]/20 rounded-full bg-white/60 backdrop-blur-sm shadow-sm">
              <FileText className="w-3.5 h-3.5 mr-1.5" />
              GET A QUOTE
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-heading font-extrabold text-[#030B7D] tracking-tight mb-3 drop-shadow-sm">
              Request a Quote
            </h1>

            <div className="w-12 h-1 bg-[#1A2FD4] mb-4 rounded-full" />

            <p className="text-black text-sm sm:text-base lg:text-lg leading-relaxed font-medium drop-shadow-sm">
              Tell us what you need, and our team will get back <br className="hidden sm:block" />to you with the right solution and pricing.
            </p>

          </div>
        </div>
      </section>

      {/* 2. QUOTE FORM + SIDE PANELS */}
      <section className="py-16 lg:py-20 bg-[#F4F7FD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {isSubmitted ? (
            <div role="status" aria-live="polite" className="max-w-2xl mx-auto bg-white p-8 sm:p-10 rounded-2xl shadow-xl text-center border-t-4 border-green-500">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#071A5C] mb-4">Your quote request was sent successfully!</h2>
              <p className="text-black leading-relaxed">Thank you for contacting Physics Instruments Co. Our team has received your request and will get back to you shortly.</p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                <Link
                  to="/"
                  className="inline-flex justify-center items-center rounded-xl bg-[#030B7D] px-6 py-3 font-semibold text-white transition hover:bg-[#1A2FD4]"
                >
                  Back to Home
                </Link>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="inline-flex justify-center items-center rounded-xl border border-[#030B7D] px-6 py-3 font-semibold text-[#030B7D] transition hover:bg-[#030B7D]/5"
                >
                  Send another request
                </button>
              </div>
            </div>
          ) : (
            <div className="grid xl:grid-cols-12 gap-8 items-start">

              {/* LEFT: why PICO + popular instruments */}
              <aside className="xl:col-span-3 xl:order-1 order-2 xl:sticky xl:top-36 space-y-6 reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700">
                <div className="bg-white rounded-3xl border border-gray-100 shadow-lg p-6">
                  <h2 className="text-lg font-bold text-[#071A5C] mb-5">Why order from PICO</h2>
                  <ul className="space-y-5">
                    {WHY_PICO.map(({ icon: Icon, title, text }) => (
                      <li key={title} className="flex gap-3">
                        <span className="w-10 h-10 shrink-0 rounded-full bg-[#EAF0FF] text-[#2563EB] flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </span>
                        <div>
                          <p className="font-semibold text-black text-sm">{title}</p>
                          <p className="text-sm text-black leading-relaxed mt-0.5">{text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-3xl border border-gray-100 shadow-lg p-6">
                  <h2 className="text-lg font-bold text-[#071A5C]">Popular instruments</h2>
                  <p className="text-sm text-black mt-1 mb-4">Tap one to fill it into the form.</p>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setFormData({ ...formData, productName: p })}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                          formData.productName === p
                            ? 'bg-[#2563EB] border-[#2563EB] text-white'
                            : 'bg-white border-gray-200 text-black hover:border-[#2563EB] hover:text-[#2563EB]'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </aside>

              {/* CENTER: form */}
              <div className="xl:col-span-6 xl:order-2 order-1 bg-white p-6 sm:p-10 rounded-2xl sm:rounded-[2rem] shadow-xl border border-gray-100 reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700">
                <form onSubmit={handleSubmit} className="space-y-12">

                  {/* Contact Details */}
                  <div>
                    <h3 className={headingCls}>Contact Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="fullName" className={labelCls}>Full Name *</label>
                        <input id="fullName" type="text" name="fullName" required value={formData.fullName} onChange={handleChange} className={inputCls} placeholder="John Doe" />
                      </div>
                      <div>
                        <label htmlFor="company" className={labelCls}>Company / Institution Name</label>
                        <input id="company" type="text" name="company" value={formData.company} onChange={handleChange} className={inputCls} placeholder="Your Organization" />
                      </div>
                      <div>
                        <label htmlFor="email" className={labelCls}>Email Address *</label>
                        <input id="email" type="email" name="email" required value={formData.email} onChange={handleChange} className={inputCls} placeholder="john@example.com" />
                      </div>
                      <div>
                        <label htmlFor="phone" className={labelCls}>Phone Number *</label>
                        <input id="phone" type="tel" name="phone" required value={formData.phone} onChange={handleChange} className={inputCls} placeholder="+91 98765 43210" />
                      </div>
                      <div>
                        <label htmlFor="country" className={labelCls}>Country</label>
                        <input id="country" type="text" name="country" value={formData.country} onChange={handleChange} className={inputCls} placeholder="e.g. India" />
                      </div>
                      <div>
                        <label htmlFor="city" className={labelCls}>City</label>
                        <input id="city" type="text" name="city" value={formData.city} onChange={handleChange} className={inputCls} placeholder="e.g. Chennai" />
                      </div>
                    </div>
                  </div>

                  {/* Requirement Details */}
                  <div>
                    <h3 className={headingCls}>Requirement Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="sm:col-span-2">
                        <label htmlFor="interest" className={labelCls}>What are you interested in? *</label>
                        <select id="interest" name="interest" required value={formData.interest} onChange={handleChange} className={`${inputCls} appearance-none`}>
                          <option value="" disabled>Select a category</option>
                          <option value="Scientific Instruments">Scientific Instruments</option>
                          <option value="Laboratory Equipment">Laboratory Equipment</option>
                          <option value="Educational Instruments">Educational Instruments</option>
                          <option value="Measuring Instruments">Measuring Instruments</option>
                          <option value="Electronic Instruments">Electronic Instruments</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="productName" className={labelCls}>Product / Instrument Name</label>
                        <input id="productName" type="text" name="productName" value={formData.productName} onChange={handleChange} className={inputCls} placeholder="e.g. Ultrasonic Interferometer" />
                      </div>
                      <div>
                        <label htmlFor="productCode" className={labelCls}>Product Code / Model Number (optional)</label>
                        <input id="productCode" type="text" name="productCode" value={formData.productCode} onChange={handleChange} className={inputCls} placeholder="e.g. BL-03 D" />
                      </div>
                      <div>
                        <label htmlFor="quantity" className={labelCls}>Quantity Required</label>
                        <input id="quantity" type="number" name="quantity" min="1" value={formData.quantity} onChange={handleChange} className={inputCls} placeholder="e.g. 5" />
                      </div>
                      <div>
                        <label htmlFor="requiredBy" className={labelCls}>Required By (optional)</label>
                        <input id="requiredBy" type="date" name="requiredBy" value={formData.requiredBy} onChange={handleChange} className={inputCls} />
                      </div>
                    </div>
                  </div>

                  {/* Additional Requirements */}
                  <div>
                    <h3 className={headingCls}>Additional Requirements</h3>
                    <label htmlFor="requirements" className={labelCls}>Tell us about your requirements</label>
                    <textarea
                      id="requirements"
                      name="requirements"
                      rows="5"
                      value={formData.requirements}
                      onChange={handleChange}
                      className={`${inputCls} resize-y`}
                      placeholder="Please provide details about the product, specifications, quantity, application, or any other requirements."
                    ></textarea>
                  </div>

                  {/* CTA */}
                  <div className="pt-6 text-center border-t border-gray-100">
                    {submitError && (
                      <p role="alert" className="mb-4 text-sm text-red-600">
                        {submitError}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={isSending}
                      className="w-full sm:w-auto inline-flex justify-center items-center px-10 py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 text-lg"
                    >
                      {isSending ? 'Sending...' : 'Get My Quote'}
                    </button>
                    <p className="text-sm text-black mt-4">
                      Our team will review your requirements and contact you shortly.
                    </p>
                  </div>
                </form>
              </div>

              {/* RIGHT: how it works + talk to us */}
              <aside className="xl:col-span-3 xl:order-3 order-3 xl:sticky xl:top-36 space-y-6 reveal-on-scroll opacity-0 translate-y-8 transition-all duration-700 delay-200">
                <div className="bg-white rounded-3xl border border-gray-100 shadow-lg p-6">
                  <h2 className="text-lg font-bold text-[#071A5C] mb-5">What happens next</h2>
                  <ol className="space-y-5">
                    {STEPS.map((s, i) => (
                      <li key={s.title} className="flex gap-3">
                        <span className="w-8 h-8 shrink-0 rounded-full bg-[#2563EB] text-white text-sm font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                        <div>
                          <p className="font-semibold text-black text-sm">{s.title}</p>
                          <p className="text-sm text-black leading-relaxed mt-0.5">{s.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="bg-[#EAF0FF] rounded-3xl border border-[#D6E2FF] p-6">
                  <h2 className="text-lg font-bold text-[#071A5C]">Prefer to talk?</h2>
                  <p className="text-sm text-black mt-1 mb-5">Reach our team directly.</p>
                  <ul className="space-y-4 text-sm">
                    <li className="flex gap-3 items-start">
                      <Phone className="w-5 h-5 text-[#2563EB] shrink-0" />
                      <a href="tel:+914443302775" className="text-black font-medium hover:text-[#2563EB] transition-colors">+91 44 4330 2775</a>
                    </li>
                    <li className="flex gap-3 items-start">
                      <Mail className="w-5 h-5 text-[#2563EB] shrink-0" />
                      <a href="mailto:pico@pico.in" className="text-black font-medium hover:text-[#2563EB] transition-colors">pico@pico.in</a>
                    </li>
                    <li className="flex gap-3 items-start">
                      <MapPin className="w-5 h-5 text-[#2563EB] shrink-0" />
                      <span className="text-black leading-relaxed">SIDCO Electronic Complex, Guindy, Chennai - 600032</span>
                    </li>
                  </ul>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 flex items-center justify-center gap-2 py-3 rounded-xl bg-white border border-[#D6E2FF] font-semibold text-[#2563EB] hover:border-[#2563EB] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                  </a>
                </div>
              </aside>

            </div>
          )}

        </div>
      </section>
    </div>
  );
}
