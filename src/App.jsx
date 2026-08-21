import { useState, useEffect } from 'react';
import { Code2, Users, Trophy, ChevronRight, Sparkles } from 'lucide-react';
import MaskedHeading from './MaskedHeading';
import { caseStudies as fallbackWebsiteCaseStudies } from './CaseStudies';
import { appStudies as fallbackAppStudies } from './AppCaseStudies';
import { erpStudies as fallbackErpStudies } from './ERPCaseStudies';
import ProjectList from './ProjectList';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('Website');

  const [websiteCaseStudies, setWebsiteCaseStudies] = useState(fallbackWebsiteCaseStudies);
  const [appStudies, setAppStudies] = useState(fallbackAppStudies);
  const [erpStudies, setErpStudies] = useState(fallbackErpStudies);

  useEffect(() => {
    fetch('http://localhost:3000/CaseStudies')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const mapData = (item) => ({
            image: item.image_url,
            caption: item.caption,
            description: item.description,
            caseStudyUrl: item.file_path,
            websiteUrl: item.website_url
          });
          
          const websites = data.filter(cs => cs.category === 'Website').map(mapData);
          const apps = data.filter(cs => cs.category === 'App').map(mapData);
          const erps = data.filter(cs => cs.category === 'ERP').map(mapData);

          if (websites.length > 0) setWebsiteCaseStudies(websites);
          if (apps.length > 0) setAppStudies(apps);
          if (erps.length > 0) setErpStudies(erps);
        }
      })
      .catch(err => console.error("Error fetching case studies:", err));
  }, []);

  const stats = [
    { label: 'Projects Completed', value: '500+', icon: <Trophy className="w-8 h-8 text-[#F38120]" /> },
    { label: 'Happy Clients', value: '300+', icon: <Users className="w-8 h-8 text-[#F38120]" /> },
    { label: 'Years of Experience', value: '10+', icon: <Code2 className="w-8 h-8 text-[#F38120]" /> },
  ];


  return (
    <div className="min-h-screen bg-slate-50 text-[#0F172A] font-sans selection:bg-[#F38120] selection:text-white pb-20">
      <main className="w-full">
        
        {/* HERO MASKED HEADING */}
        <MaskedHeading
          text="Custom software that moves business forward"
          mediaType="image"
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80"
          fillScale={1.25}
          parallax={26}
          reveal="rise"
          trigger="view"
          drift={18}
          brightness={0.9}
          saturation={1.1}
          grayscale={false}
          duration={1.1}
          stagger={0.09}
          align="center"
          weight={700}
          tracking={-0.03}
          lineHeight={1.06}
          textScale={0.115}
        />

        {/* INTRODUCTION SECTION */}
        <section className="relative -mt-24 z-10 mx-auto max-w-5xl px-6 lg:px-8 mb-24">
          <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-10 md:p-16 shadow-[0_20px_60px_rgba(18,19,60,0.08)] border border-white flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 text-[#F38120] font-bold text-sm tracking-widest uppercase mb-8">
              <Sparkles className="w-4 h-4" /> Welcome to Pisoft
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 tracking-tight leading-tight">
              Transforming Ideas into <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F38120] to-[#ff9b44]">Digital Reality</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl leading-relaxed font-medium mb-12">
              Pisoft Informatics is a premier software development agency specializing in cutting-edge Web, Mobile, and Enterprise solutions. We build scalable digital products that drive growth and empower businesses to succeed in the modern era.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group flex items-center justify-center gap-2 bg-[#F38120] hover:bg-[#d6701a] text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-[#F38120]/30 hover:shadow-[#F38120]/50 hover:-translate-y-1">
                Start Your Project
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 px-8 py-4 rounded-full font-bold text-lg transition-all">
                Our Services
              </button>
            </div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-10 rounded-[2rem] bg-white shadow-xl shadow-slate-200/40 border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
                <div className="p-5 bg-orange-50 rounded-2xl mb-6">
                  {stat.icon}
                </div>
                <h3 className="text-5xl font-black text-slate-900 mb-2">{stat.value}</h3>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>



        {/* CASE STUDIES SECTION */}
        <section className="mx-auto w-full max-w-[100rem] px-4 sm:px-6 lg:px-8 mb-20 md:mb-32">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
            <p className="mb-3 md:mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-[#F38120]">Our Portfolio</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-4 md:mb-6 leading-tight">Featured Projects</h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 px-2 sm:px-0 mb-8">Explore how we've helped businesses transform their operations through innovative technology.</p>
            
            <div className="flex justify-center">
              <select
                className="w-full max-w-xs rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-sm outline-none transition focus:border-[#F38120] focus:ring-1 focus:ring-[#F38120] cursor-pointer"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="Website">Websites</option>
                <option value="App">Mobile Apps</option>
                <option value="ERP">ERP Systems</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-10 mb-16 md:mb-24 w-full">
            {/* Dynamic Category List */}
            <div className="w-full">
              <div className="mb-6 md:mb-8 text-center sm:text-left">
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                  {selectedCategory === 'Website' ? 'Websites' : selectedCategory === 'App' ? 'Mobile Apps' : 'ERP Systems'}
                </h3>
              </div>
              <ProjectList 
                items={
                  selectedCategory === 'Website' ? websiteCaseStudies : 
                  selectedCategory === 'App' ? appStudies : 
                  erpStudies
                } 
              />
            </div>
          </div>
        </section>

        {/* CTA FOOTER */}
        <section className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#F38120] to-[#d6701a] rounded-[3rem] p-12 md:p-20 text-center text-white shadow-2xl shadow-[#F38120]/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black mb-6">Ready to Build Something Amazing?</h2>
              <p className="text-xl md:text-2xl text-white/90 font-medium mb-10 max-w-2xl mx-auto">
                Let's collaborate to turn your vision into a successful digital product. Our team is ready for your next big idea.
              </p>
              <button className="bg-white text-[#F38120] px-10 py-5 rounded-full font-black text-xl hover:bg-slate-50 hover:scale-105 transition-all shadow-xl">
                Contact Us Today
              </button>
            </div>
          </div>
          
          <div className="mt-16 text-center text-slate-500 font-bold tracking-wide">
            &copy; {new Date().getFullYear()} Pisoft Informatics. All rights reserved.
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;

