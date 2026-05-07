
import { TeamMember, Service, BlogPost } from './types';

export const CLINIC_INFO = {
  name: "Sudantika Family Dentistry",
  address: "61, E 2 vasant kunj, Pocket 2, Mahipalpur Village, New Delhi, Delhi 110070",
  phone: "09705691254",
  email: "info@sudantika.com",
  hours: {
    weekdays: "9:00 AM - 8:00 PM",
    saturday: "10:00 AM - 6:00 PM",
    sunday: "Closed",
  }
};

export const SERVICES: Service[] = [
  {
    id: "general",
    title: "General Dentistry",
    description: "Comprehensive checkups, cleanings, and preventative care for the whole family.",
    icon: "Stethoscope",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    description: "Teeth whitening, veneers, and smile makeovers to boost your confidence.",
    icon: "Sparkles",
    image: "https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ortho",
    title: "Orthodontics",
    description: "Modern braces and clear aligners to straighten your teeth effectively.",
    icon: "Activity",
    image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "implants",
    title: "Dental Implants",
    description: "Permanent solutions for missing teeth that look and feel natural.",
    icon: "Shield",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pediatric",
    title: "Pediatric Dentistry",
    description: "Gentle and fun dental care specifically designed for children.",
    icon: "Heart",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "emergency",
    title: "Emergency Care",
    description: "Prompt attention to dental emergencies to relieve pain and fix issues.",
    icon: "Clock",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800"
  }
];

export const TEAM: TeamMember[] = [
  {
    id: "1",
    name: "Dr. Arun Sharma",
    role: "Senior Dentist",
    specialization: "Implantology & Oral Surgery",
    bio: "With over 15 years of experience, Dr. Sharma specializes in complex oral surgeries and dental implants.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "2",
    name: "Dr. Priya Varma",
    role: "Cosmetic Dentist",
    specialization: "Aesthetic Dentistry",
    bio: "Dr. Varma is passionate about creating beautiful smiles through minimally invasive cosmetic procedures.",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "3",
    name: "Dr. Rahul Gupta",
    role: "Orthodontist",
    specialization: "Braces & Aligners",
    bio: "Expert in traditional and modern orthodontic treatments for children and adults.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800"
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: "blog-1",
    title: "The Importance of Regular Dental Checkups",
    excerpt: "Why you shouldn't skip your 6-month dental appointment and how it saves you money in the long run.",
    content: "Full content here...",
    date: "2024-03-15",
    author: "Dr. Arun Sharma",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800",
    category: "Oral Health"
  },
  {
    id: "blog-2",
    title: "Teeth Whitening: Facts vs Fiction",
    excerpt: "Common myths about teeth whitening debunked by our experts.",
    content: "Full content here...",
    date: "2024-03-10",
    author: "Dr. Priya Varma",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    category: "Cosmetic"
  },
  {
    id: "blog-3",
    title: "Caring for Your Child's First Teeth",
    excerpt: "Tips and tricks for establishing lifelong healthy dental habits for your little ones.",
    content: "Full content here...",
    date: "2024-03-05",
    author: "Dr. Rahul Gupta",
    image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800",
    category: "Pediatric"
  }
];
