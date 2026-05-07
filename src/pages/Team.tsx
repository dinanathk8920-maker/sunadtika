
import { motion } from 'motion/react';
import { TEAM } from '@/src/constants';
import { Linkedin, Mail, Twitter } from 'lucide-react';

export default function Team() {
  return (
    <div className="pt-24 pb-24">
      {/* Header */}
      <section className="bg-slate-900 py-20 mb-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Meet Our Specialists</h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              Highly skilled professionals dedicated to your oral health and well-being.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative mb-6 overflow-hidden rounded-[2.5rem]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex justify-center space-x-4">
                    <button className="p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-md transition-colors"><Linkedin className="w-5 h-5 text-white" /></button>
                    <button className="p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-md transition-colors"><Twitter className="w-5 h-5 text-white" /></button>
                    <button className="p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-md transition-colors"><Mail className="w-5 h-5 text-white" /></button>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-900">{member.name}</h3>
                <p className="text-sky-600 font-semibold tracking-wide uppercase text-xs">{member.role} — {member.specialization}</p>
                <p className="text-slate-600 leading-relaxed pt-2">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Join CTA */}
        <div className="mt-32 p-12 bg-sky-50 rounded-[3rem] text-center border border-sky-100 italic">
          <p className="text-slate-700 text-lg">
            Our team is growing! We're always looking for passionate dental professionals to join the Sudantika family. 
            <br />
            <span className="text-sky-600 font-bold not-italic mt-4 inline-block hover:underline cursor-pointer">View Careers</span>
          </p>
        </div>
      </div>
    </div>
  );
}
