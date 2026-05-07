
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Star, ShieldCheck, HeartPulse, Sparkles, Activity, Clock, Stethoscope, Shield, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, CLINIC_INFO } from '@/src/constants';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const iconMap = {
  Stethoscope,
  Sparkles,
  Activity,
  Shield,
  HeartPulse,
  Clock
};

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000"
            alt="Sudantika Dentistry Clinic"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sky-900/90 via-sky-900/60 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block px-4 py-1.5 bg-sky-500/20 backdrop-blur-md border border-sky-400/30 rounded-full text-sky-200 text-xs font-semibold uppercase tracking-[0.2em] mb-6">
              Sudantika Family Dentistry
            </span>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
              Your Journey to a <span className="text-sky-400">Radiant Smile</span> Starts Here
            </h1>
            <p className="text-lg md:text-xl text-sky-100/80 mb-10 leading-relaxed">
              Experience modern dental care in the heart of Delhi. From routine checkups to complex procedures, we provide compassionate care for your entire family.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/appointment"
                className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-sky-600/30 flex items-center"
              >
                <span>Book Now</span>
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/team"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-lg transition-all"
              >
                Meet Our Team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sky-600 font-bold uppercase tracking-widest text-xs mb-3">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Comprehensive Dental Services</h3>
            <p className="text-slate-600 text-lg">
              We leverage cutting-edge technology and years of expertise to provide a wide range of dental treatments.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {SERVICES.map((service) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap] || Stethoscope;
              return (
                <motion.div
                  key={service.id}
                  variants={item}
                  className="bg-white overflow-hidden rounded-3xl border border-slate-100 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-600/5 transition-all group shrink-0"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center shadow-lg">
                      <Icon className="w-6 h-6 text-sky-600" />
                    </div>
                  </div>
                  <div className="p-8">
                    <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                    <p className="text-slate-600 leading-relaxed mb-6 line-clamp-2">{service.description}</p>
                    <Link to="/about" className="text-sky-600 font-semibold text-sm flex items-center hover:translate-x-1 transition-transform">
                      Learn more <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000"
                  alt="Modern Dental Equipment"
                  className="rounded-[3rem] shadow-2xl relative z-10"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-sky-500/10 rounded-full blur-3xl z-0" />
                <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-sky-600/10 rounded-full blur-3xl z-0" />
              </div>
            </div>
            
            <div className="w-full lg:w-1/2 space-y-8">
              <div>
                <h2 className="text-sky-600 font-bold uppercase tracking-widest text-xs mb-3">Why Choose Sudantika</h2>
                <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Exceptional Care You Can Trust</h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  We believe dental care should be painless, personal, and professional. Our clinic is designed to make you feel at home.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Advanced Tech", desc: "Digital X-rays & AI diagnostics" },
                  { title: "Expert Staff", desc: "Highly qualified specialists" },
                  { title: "Painless Treatment", desc: "Modern anesthesia techniques" },
                  { title: "Family Friendly", desc: "Care for all age groups" }
                ].map((feature, i) => (
                  <div key={i} className="flex space-x-4">
                    <CheckCircle2 className="w-6 h-6 text-sky-500 shrink-0" />
                    <div>
                      <h5 className="font-bold text-slate-900">{feature.title}</h5>
                      <p className="text-sm text-slate-500">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Link
                to="/about"
                className="inline-block border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-8 py-3 rounded-full font-bold transition-all"
              >
                Learn Our Full Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5">
          <Star className="w-64 h-64 text-white" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-white mb-4">What Our Patients Say</h3>
            <div className="flex justify-center space-x-1">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Anjali Singh",
                text: "The best dental experience I've had. Dr. Sharma was extremely patient and explained everything clearly.",
                date: "March 2024"
              },
              {
                name: "Vikram Mehra",
                text: "Modern clinic with top-notch hygiene. My kids actually look forward to their dental visits now!",
                date: "February 2024"
              },
              {
                name: "Ritu Kapoor",
                text: "I got my dental implants done here. Highly professional and the results are amazing. Thank you Sudantika!",
                date: "January 2024"
              }
            ].map((testi, i) => (
              <div key={i} className="bg-white/5 border border-white/10 backdrop-blur-sm p-8 rounded-3xl">
                <p className="text-white/80 italic mb-6 leading-relaxed">"{testi.text}"</p>
                <div>
                  <h5 className="text-white font-bold">{testi.name}</h5>
                  <p className="text-sky-400 text-xs font-semibold">{testi.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-sky-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">Ready for a Brighter Smile?</h3>
          <p className="text-xl text-sky-100 mb-10 max-w-2xl mx-auto">
            Book your appointment today and take the first step towards better oral health.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/appointment"
              className="bg-white text-sky-600 hover:bg-sky-50 px-10 py-4 rounded-full font-bold text-lg transition-all"
            >
              Book an Appointment
            </Link>
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="bg-sky-700/50 hover:bg-sky-700 text-white border border-sky-400/30 px-10 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center space-x-2"
            >
              <Phone className="w-5 h-5" />
              <span>Call: {CLINIC_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
