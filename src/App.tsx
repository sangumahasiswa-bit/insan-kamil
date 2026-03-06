import React, { useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Users,
  Award,
  ChevronRight,
  ChevronLeft,
  Calendar,
  MessageCircle,
  ExternalLink,
  ChevronDown,
  Info,
  Menu,
  X,
  Quote
} from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Programs />
        <Library />
        <News />
        <Creations />
        <Testimonials />
        <FAQ />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-indigo-700 p-2 rounded-lg">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl text-indigo-900">Insan Kamil</span>
            </div>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <a href="#" className="border-indigo-500 text-indigo-600 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Beranda
              </a>
              <a href="#" className="border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Program
              </a>
              <a href="#" className="border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Pustaka
              </a>
              <a href="#" className="border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Berita
              </a>
              <a href="#" className="border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Tentang Kami
              </a>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <a href="#" className="text-slate-500 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">
              Masuk
            </a>
            <a href="#" className="bg-indigo-700 text-white hover:bg-indigo-800 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors">
              Pendaftaran
            </a>
          </div>
          <div className="-mr-2 flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="pt-2 pb-3 space-y-1">
            <a href="#" className="bg-indigo-50 border-indigo-500 text-indigo-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">Beranda</a>
            <a href="#" className="border-transparent text-slate-500 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">Program</a>
            <a href="#" className="border-transparent text-slate-500 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">Pustaka</a>
            <a href="#" className="border-transparent text-slate-500 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">Berita</a>
            <a href="#" className="border-transparent text-slate-500 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">Tentang Kami</a>
          </div>
          <div className="pt-4 pb-3 border-t border-slate-200">
            <div className="flex items-center px-4 space-x-3">
              <a href="#" className="block text-center w-full text-slate-500 hover:text-slate-900 px-3 py-2 rounded-md text-base font-medium border border-slate-300">
                Masuk
              </a>
              <a href="#" className="block text-center w-full bg-indigo-700 text-white hover:bg-indigo-800 px-3 py-2 rounded-md text-base font-medium">
                Pendaftaran
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <div className="relative bg-slate-900 pt-16 pb-32 flex items-center justify-center min-h-[600px]">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1584553421349-3557471bed79?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Pesantren Building"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <span className="inline-block py-1.5 px-4 rounded-full bg-cyan-400/20 text-cyan-300 text-sm font-semibold tracking-wide mb-6 border border-cyan-400/30">
          Penerimaan Santri Baru 2024/2025
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
          Mencetak Generasi Qur'ani, <br className="hidden md:block" /> Unggul dalam Sains & Teknologi
        </h1>
        <p className="mt-4 text-xl text-slate-300 max-w-3xl mx-auto mb-10">
          Pondok Pesantren Insan Kamil memadukan kurikulum salafiyah yang otentik dengan kurikulum nasional yang inovatif.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-lg text-lg font-medium transition-colors shadow-lg shadow-indigo-600/30">
            Daftar Sekarang
          </a>
          <a href="#" className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-3.5 rounded-lg text-lg font-medium transition-colors backdrop-blur-sm">
            Pelajari Program
          </a>
        </div>
      </div>
    </div>
  );
}

function Stats() {
  const stats = [
    { id: 1, name: 'Santri Aktif', value: '1,200+', icon: Users },
    { id: 2, name: 'Asatidz Berpengalaman', value: '85+', icon: GraduationCap },
    { id: 3, name: 'Program Unggulan', value: '12', icon: Award },
    { id: 4, name: 'Alumni Tersebar', value: '5,000+', icon: BookOpen },
  ];

  return (
    <div className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 text-center">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-50 text-indigo-600 mb-4">
                <stat.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <dd className="text-3xl font-bold tracking-tight text-slate-900">{stat.value}</dd>
              <dt className="text-sm font-medium text-slate-500 mt-1">{stat.name}</dt>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function Programs() {
  const programs = [
    {
      title: "Tahfizh Al-Qur'an",
      description: "Program menghafal Al-Qur'an 30 Juz dengan tajwid dan fashahah yang mumpuni.",
      icon: BookOpen,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
    {
      title: "Kajian Kitab Kuning",
      description: "Mempelajari literatur klasik Islam meliputi Fiqih, Aqidah, Akhlak, dan Nahwu Shorof.",
      icon: BookOpen,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
    },
    {
      title: "Sains & Teknologi",
      description: "Kurikulum modern dengan fokus pada Matematika, IPA, dan penguasaan Teknologi Informasi.",
      icon: BookOpen, // Using BookOpen as placeholder for science icon
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    }
  ];

  return (
    <div className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">Program Pendidikan Unggulan</h2>
          <p className="text-lg text-slate-600">
            Kurikulum yang dirancang khusus untuk membentuk pribadi yang intelek, religius, dan berdaya saing global.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className={`inline-flex items-center justify-center p-3 rounded-xl ${program.iconBg} ${program.iconColor} mb-6`}>
                <program.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{program.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {program.description}
              </p>
              <a href="#" className="inline-flex items-center text-indigo-600 font-medium hover:text-indigo-700">
                Selengkapnya <ChevronRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Library() {
  const books = [
    { title: "Fathul Qarib", author: "Ibnu Qasim al-Ghazi", tag: "Fiqih", image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400&h=500" },
    { title: "Riyadhus Shalihin", author: "Imam An-Nawawi", tag: "Hadits", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400&h=500" },
    { title: "Al-Hikam", author: "Ibnu Athaillah", tag: "Tasawuf", image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400&h=500" },
    { title: "Alfiyah Ibnu Malik", author: "Ibnu Malik", tag: "Nahwu", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400&h=500" },
    { title: "Tafsir Jalalain", author: "Al-Mahalli & As-Suyuthi", tag: "Tafsir", image: "https://images.unsplash.com/photo-1495640388908-05fa85288e61?auto=format&fit=crop&q=80&w=400&h=500" },
  ];

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">Pustaka Digital</h2>
            <p className="text-lg text-slate-600">
              Akses ribuan koleksi kitab klasik, buku modern, dan publikasi ilmiah santri dalam genggaman.
            </p>
          </div>
          <div className="flex gap-2 mt-6 md:mt-0">
            <button className="p-2 rounded-full border border-slate-300 text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button className="p-2 rounded-full border border-slate-300 text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex overflow-x-auto pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 gap-6 snap-x">
          {books.map((book, index) => (
            <div key={index} className="flex-none w-[280px] snap-start group cursor-pointer">
              <div className="relative rounded-2xl overflow-hidden mb-4 aspect-[3/4] bg-slate-100">
                <img 
                  src={book.image} 
                  alt={book.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-slate-700">
                  {book.tag}
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">{book.title}</h3>
              <p className="text-sm text-slate-500">{book.author}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function News() {
  const newsList = [
    {
      tag: "Akademik",
      title: "Kunjungan Edukatif Santri ke Pusat Observasi Astronomi",
      date: "12 Mei 2024",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=200&h=150"
    },
    {
      tag: "Event",
      title: "Wisuda Tahfizh Angkatan ke-15: Melahirkan 50 Hafizh Baru",
      date: "08 Mei 2024",
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=200&h=150"
    },
    {
      tag: "Prestasi",
      title: "Prestasi Gemilang: Santri Kita Juara 1 Lomba Pidato Bahasa Arab",
      date: "02 Mei 2024",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=200&h=150"
    }
  ];

  return (
    <div className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Warta Pesantren</h2>
          <a href="#" className="hidden sm:inline-flex items-center text-indigo-600 font-medium hover:text-indigo-700">
            Semua Berita <ChevronRight className="ml-1 h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Article */}
          <div className="lg:col-span-7 bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 group cursor-pointer">
            <div className="aspect-[16/9] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800&h=450" 
                alt="Main news" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold">Headline</span>
                <span className="flex items-center text-sm text-slate-500">
                  <Calendar className="h-4 w-4 mr-1.5" /> 15 Mei 2024
                </span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">
                Semarak Ramadhan: I'tikaf Akbar & Buka Puasa Bersama 1000 Santri
              </h3>
              <p className="text-slate-600 mb-6 line-clamp-2">
                Menyambut sepuluh malam terakhir bulan suci, pesantren mengadakan kegiatan rutin yang mempererat ukhuwah sekaligus meningkatkan spiritualitas seluruh sivitas akademika...
              </p>
              <button className="bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-800 transition-colors">
                Baca Selengkapnya
              </button>
            </div>
          </div>

          {/* Side Articles */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {newsList.map((news, index) => (
              <div key={index} className="flex gap-4 bg-white rounded-2xl p-4 shadow-sm border border-slate-200 group cursor-pointer hover:shadow-md transition-shadow">
                <div className="w-32 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                  <img 
                    src={news.image} 
                    alt={news.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-xs font-semibold text-indigo-600 mb-2">{news.tag}</span>
                  <h4 className="text-base font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                    {news.title}
                  </h4>
                  <span className="text-xs text-slate-500">{news.date}</span>
                </div>
              </div>
            ))}
            <div className="mt-auto pt-4 sm:hidden">
              <a href="#" className="inline-flex items-center text-indigo-600 font-medium hover:text-indigo-700">
                Semua Berita <ChevronRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Creations() {
  const creations = [
    {
      title: "Antologi Puisi: Suara dari",
      author: "Ahmad Fauzi",
      year: "2024",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400&h=300"
    },
    {
      title: "Jurnal Ilmiah Santri: Energi",
      author: "Siti Aminah",
      year: "2023",
      image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400&h=300"
    },
    {
      title: "Komik Islami: Adab Makan &",
      author: "Rizky Pratama",
      year: "2024",
      image: "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?auto=format&fit=crop&q=80&w=400&h=300"
    },
    {
      title: "Kaligrafi Kontemporer: Ayat Kursi",
      author: "Umar Bakri",
      year: "2024",
      image: "https://images.unsplash.com/photo-1584281722829-91b72ebf4c2c?auto=format&fit=crop&q=80&w=400&h=300"
    }
  ];

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">Kreasi & Karya Santri</h2>
          <p className="text-lg text-slate-600">
            Manifestasi bakat dan kreativitas santri Insan Kamil dalam berbagai bidang seni dan intelektualitas.
          </p>
          <div className="w-24 h-1 bg-indigo-600 mx-auto mt-8 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {creations.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
              <div className="aspect-[4/3] overflow-hidden bg-slate-100 p-6 flex items-center justify-center">
                {/* Placeholder for abstract artwork styling as seen in design */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500 opacity-80 mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-slate-900 mb-2 line-clamp-1">{item.title}</h3>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">{item.author}</span>
                  <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs font-medium">{item.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 shadow-sm text-base font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 transition-colors">
            Lihat Galeri Kreasi
          </button>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  const testimonials = [
    {
      quote: "Anak saya mengalami perubahan karakter yang luar biasa. Tidak hanya cerdas secara akademik, tapi sangat santun dan hafal 10 juz dalam 3 tahun.",
      name: "Dr. H. Ahmad Mudzakkir",
      role: "Wali Santri",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      quote: "Bekal bahasa Arab dan hafalan Qur'an dari pondok sangat memudahkan saya saat menempuh studi di Al-Azhar Kairo. Insan Kamil adalah rumah terbaik.",
      name: "Sarah Azzahra",
      role: "Alumni (Kairo)",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      quote: "Sistem pembelajarannya sangat modern namun tetap menjaga nilai-nilai luhur pesantren. Fasilitasnya sangat memadai untuk kenyamanan belajar anak.",
      name: "Bpk. Ridwan Hakim",
      role: "Wali Santri",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    }
  ];

  return (
    <div className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">Apa Kata Mereka?</h2>
          <p className="text-lg text-slate-600">
            Pengalaman nyata dari orang tua dan alumni tentang pendidikan di Insan Kamil.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 relative mt-8">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                <img 
                  src={item.avatar} 
                  alt={item.name} 
                  className="w-20 h-20 rounded-full border-4 border-white shadow-md object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-center mt-10">
                <Quote className="h-8 w-8 text-indigo-100 mx-auto mb-4" />
                <p className="text-slate-600 italic mb-6 leading-relaxed">"{item.quote}"</p>
                <h4 className="font-bold text-slate-900">{item.name}</h4>
                <p className="text-sm text-slate-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FAQ() {
  const faqs = [
    { question: "Bagaimana prosedur pendaftaran santri baru?" },
    { question: "Apakah ada program beasiswa bagi santri berprestasi?" },
    { question: "Bagaimana kurikulum yang diterapkan di Insan Kamil?" },
    { question: "Apa saja fasilitas pendukung yang tersedia?" },
  ];

  return (
    <div className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3 mb-12">
          <Info className="h-8 w-8 text-indigo-600" />
          <h2 className="text-3xl font-bold text-slate-900">Pertanyaan Sering Diajukan</h2>
        </div>

        <div className="space-y-4 mb-16">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-slate-200 rounded-xl p-5 flex justify-between items-center cursor-pointer hover:border-indigo-300 transition-colors">
              <span className="font-medium text-slate-900">{faq.question}</span>
              <ChevronDown className="h-5 w-5 text-slate-400" />
            </div>
          ))}
        </div>

        <div className="bg-indigo-800 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold text-white mb-2">Masih punya pertanyaan lain?</h3>
            <p className="text-indigo-200">Tim kami siap membantu Anda memberikan informasi yang dibutuhkan.</p>
          </div>
          <button className="flex-shrink-0 bg-white text-indigo-800 px-6 py-3 rounded-lg font-medium hover:bg-indigo-50 transition-colors">
            Hubungi Kami di WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}

function BottomCTA() {
  return (
    <div className="py-24 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-50 rounded-3xl p-10 md:p-16 text-center border border-indigo-100 relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-50 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
          </div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center p-4 bg-white rounded-2xl shadow-sm mb-8 text-indigo-600">
              <ExternalLink className="h-8 w-8" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Mulai Perjalanan Pendidikan Hebat</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
              Bergabunglah dengan ribuan santri lainnya yang telah mengukir prestasi dan membangun karakter mulia di Pesantren Insan Kamil.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-indigo-700 text-white px-8 py-3.5 rounded-lg text-base font-medium hover:bg-indigo-800 transition-colors shadow-md shadow-indigo-200">
                Daftar Sekarang
              </button>
              <button className="bg-white text-slate-700 border border-slate-300 px-8 py-3.5 rounded-lg text-base font-medium hover:bg-slate-50 transition-colors shadow-sm">
                Unduh Brosur (PDF)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#F1F5F9] pt-16 pb-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-indigo-700 p-2 rounded-lg">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl text-indigo-900">Insan Kamil</span>
            </div>
            <p className="text-slate-600 leading-relaxed max-w-sm">
              Mencetak generasi rabbani yang unggul dalam ilmu, santun dalam perilaku, dan bermanfaat bagi umat.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6">Navigasi</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors">Akademik</a></li>
              <li><a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors">Pendaftaran</a></li>
              <li><a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors">Fasilitas</a></li>
              <li><a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors">Kontak</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Sumber Daya</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors">Pustaka Digital</a></li>
              <li><a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors">Kreasi Santri</a></li>
              <li><a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors">Warta Pesantren</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="text-slate-600">Jl. Pendidikan No. 123, Kota Santri</li>
              <li><a href="mailto:info@insankamil.sch.id" className="text-slate-600 hover:text-indigo-600 transition-colors">info@insankamil.sch.id</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 text-center">
          <p className="text-slate-500 text-sm">
            © 2024 Insan Kamil. Dikelola oleh Tim IT Pesantren.
          </p>
        </div>
      </div>
    </footer>
  );
}
