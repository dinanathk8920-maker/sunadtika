
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Clock, User, Mail, Phone, MessageSquare, CheckCircle2 } from 'lucide-react';
import { SERVICES, CLINIC_INFO } from '@/src/constants';
import { format } from 'date-fns';

export default function Appointment() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: SERVICES[0].id,
    date: format(new Date(), 'yyyy-MM-dd'),
    time: '09:00',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Appointment request:', formData);
    setIsSubmitted(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="pt-40 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[3rem] shadow-2xl border border-sky-50 max-w-lg"
        >
          <div className="w-24 h-24 bg-sky-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-12 h-12 text-sky-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Request Sent!</h1>
          <p className="text-slate-600 mb-8 leading-relaxed font-sans">
            Thank you, <span className="font-bold text-slate-900">{formData.name}</span>. We've received your appointment request for {format(new Date(formData.date), 'PPPP')} at {formData.time}.
            <br /><br />
            Our team will contact you shortly at <span className="font-bold text-slate-900">{formData.phone}</span> to confirm.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-4 rounded-2xl transition-all"
          >
            Book Another Appointment
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Info Side */}
          <div className="space-y-12 lg:sticky lg:top-32">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">Schedule Your Visit</h1>
              <p className="text-xl text-slate-600 font-sans">
                Take the first step towards a healthier, brighter smile. Fill out the form, and our coordinator will get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Phone, label: "Immediate Assistance?", text: CLINIC_INFO.phone },
                { icon: Mail, label: "Questions?", text: CLINIC_INFO.email },
                { icon: Clock, label: "Clinic Hours", text: `${CLINIC_INFO.hours.weekdays} (Sat: ${CLINIC_INFO.hours.saturday})` }
              ].map((item, i) => (
                <div key={i} className="flex space-x-4 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                  <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-sky-600 uppercase tracking-wider">{item.label}</p>
                    <p className="text-lg font-bold text-slate-800">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 bg-slate-900 rounded-[2rem] text-white">
              <h4 className="font-bold mb-2">Emergency?</h4>
              <p className="text-slate-400 text-sm mb-4">If you are experiencing severe pain or a dental emergency, call us immediately for priority care.</p>
              <a href={`tel:${CLINIC_INFO.phone}`} className="inline-flex items-center text-sky-400 font-bold hover:underline">
                Call Emergency Line <Phone className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 md:p-12 rounded-[3.5rem] shadow-xl border border-slate-100"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center">
                    <User className="w-4 h-4 mr-2 text-sky-600" /> Name
                  </label>
                  <input
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-sky-500 transition-all font-sans"
                    placeholder="John Doe"
                  />
                </div>
                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center">
                    <Mail className="w-4 h-4 mr-2 text-sky-600" /> Email
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-sky-500 transition-all font-sans"
                    placeholder="john@example.com"
                  />
                </div>
                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center">
                    <Phone className="w-4 h-4 mr-2 text-sky-600" /> Phone
                  </label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-sky-500 transition-all font-sans"
                    placeholder="09XXX XXXXX"
                  />
                </div>
                {/* Service */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center">
                    <CalendarIcon className="w-4 h-4 mr-2 text-sky-600" /> Service
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-sky-500 transition-all font-sans appearance-none"
                  >
                    {SERVICES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                  </select>
                </div>
                {/* Date */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center">
                    <CalendarIcon className="w-4 h-4 mr-2 text-sky-600" /> Preferred Date
                  </label>
                  <input
                    required
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-sky-500 transition-all font-sans"
                  />
                </div>
                {/* Time */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-sky-600" /> Preferred Time
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-sky-500 transition-all font-sans"
                  >
                    <option value="09:00">09:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="01:00">01:00 PM</option>
                    <option value="02:00">02:00 PM</option>
                    <option value="03:00">03:00 PM</option>
                    <option value="04:00">04:00 PM</option>
                    <option value="05:00">05:00 PM</option>
                    <option value="06:00">06:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center">
                  <MessageSquare className="w-4 h-4 mr-2 text-sky-600" /> Message (Optional)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-5 py-4 rounded-3xl bg-slate-50 border-none focus:ring-2 focus:ring-sky-500 transition-all font-sans resize-none"
                  placeholder="Tell us about your concern..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-5 rounded-2xl text-lg transition-all shadow-xl shadow-sky-600/20 active:scale-95"
              >
                Send Appointment Request
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
