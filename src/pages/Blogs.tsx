
import { motion } from 'motion/react';
import { BLOGS } from '@/src/constants';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blogs() {
  return (
    <div className="pt-24 pb-24">
      {/* Header */}
      <section className="bg-sky-50 py-20 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">Patient Resources & Tips</h1>
              <p className="text-xl text-slate-600 leading-relaxed font-sans">
                Stay informed about the latest in dental care, procedures, and at-home maintenance.
              </p>
            </div>
            <div className="relative w-full md:w-80">
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="w-full pl-12 pr-4 py-3 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {BLOGS.map((blog, i) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col h-full group"
            >
              <div className="relative mb-6 overflow-hidden rounded-3xl aspect-[16/10]">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-sky-600 shadow-lg">
                    {blog.category}
                  </span>
                </div>
              </div>
              
              <div className="flex-grow space-y-4">
                <div className="flex items-center space-x-4 text-xs text-slate-500 font-medium">
                  <span className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1" /> {blog.date}</span>
                  <span className="flex items-center"><User className="w-3.5 h-3.5 mr-1" /> {blog.author}</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors leading-tight">
                  {blog.title}
                </h3>
                <p className="text-slate-600 line-clamp-3 leading-relaxed font-sans">
                  {blog.excerpt}
                </p>
              </div>
              
              <button className="mt-8 flex items-center text-sky-600 font-bold hover:translate-x-1 transition-transform">
                Read Article <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </motion.article>
          ))}
        </div>

      </div>
    </div>
  );
}
