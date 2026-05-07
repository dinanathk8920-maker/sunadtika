
import { motion } from 'motion/react';
import { CLINIC_INFO } from '@/src/constants';
import { ShieldCheck, Users2, Award, HeartHandshake } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 pb-24">
      {/* Header */}
      <section className="bg-sky-50 py-20 mb-20 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6"> Our Story & Philosophy</h1>
            <p className="text-xl text-slate-600 leading-relaxed font-sans">
              Founded on the principles of integrity, innovation, and compassion, Sudantika Family Dentistry has been serving the Mahipalpur community for years. 
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission/Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">A New Standard of Dental Excellence</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                At Sudantika, we're not just about fixing teeth; we're about improving lives. We understand that visiting the dentist can be stressful for many. That's why we've redesigned the dental experience from the ground up to be calm, transparent, and patient-centered.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Our clinic in Vasant Kunj is equipped with the latest diagnostic tools, allowing us to catch issues early and provide minimally invasive treatments. We believe education is key, so we take the time to explain every procedure and answer all your questions.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 ring-1 ring-slate-100 p-8 rounded-3xl bg-white shadow-sm">
              <div className="space-y-3">
                <ShieldCheck className="w-8 h-8 text-sky-600" />
                <h4 className="font-bold text-slate-800">Safe & Ethical</h4>
                <p className="text-sm text-slate-500">We adhere to the highest sterilization and safety protocols.</p>
              </div>
              <div className="space-y-3">
                <Users2 className="w-8 h-8 text-sky-600" />
                <h4 className="font-bold text-slate-800">Patient-Centric</h4>
                <p className="text-sm text-slate-500">Every treatment plan is tailored to your unique needs.</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1510674485131-dc88d98343b1?auto=format&fit=crop&q=80&w=1000" 
              alt="Medical Team" 
              className="rounded-[3rem] shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full bg-sky-100 rounded-[3rem]" />
          </div>
        </div>

        {/* Values */}
        <section className="py-20 border-t border-slate-100">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-slate-900">Our Core Values</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Compassion",
                desc: "We treat every patient like family, ensuring a comfortable and stress-free environment.",
                icon: HeartHandshake,
                image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Innovation",
                desc: "We stay at the forefront of dental technology to provide the best possible outcomes.",
                icon: Award,
                image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Integrity",
                desc: "Transparent pricing and honest advice. We only recommend treatments you truly need.",
                icon: ShieldCheck,
                image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800"
              }
            ].map((value, i) => (
              <div key={i} className="group">
                <div className="relative h-64 overflow-hidden rounded-[2rem] mb-6">
                  <img 
                    src={value.image} 
                    alt={value.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-sky-900/40 group-hover:bg-sky-900/20 transition-colors" />
                  <div className="absolute top-6 left-6 w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                    <value.icon className="w-6 h-6 text-sky-600" />
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-3">{value.title}</h4>
                <p className="text-slate-600 leading-relaxed font-sans">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
