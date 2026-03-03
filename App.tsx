import React, { useState, useMemo } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import { CAREER_CATEGORIES, GUIDE_SECTIONS, UNIVERSITIES, UCLV_DATA } from './data';
import { 
  IconHome, IconBook, IconGear, IconHealth, getIcon, IconChevronRight, IconArrowLeft, IconSearch, IconX, 
  IconGraduationCap, IconMapPin, IconPhone, IconStar, IconBulb, IconTarget, IconClipboard, IconCalendar,
  IconBuilding, IconCertificate, IconTrophy, IconUser, IconBriefcase, IconChart, IconAtom, IconGlobe, IconUniversity
} from './components/Icons';

// --- Visual & Clipart Components ---

const IllustrationStudy = () => (
  <div className="relative w-48 h-48 mx-auto md:mx-0">
    <div className="absolute inset-0 bg-blue-100 rounded-full opacity-20 animate-blob"></div>
    <div className="absolute top-0 right-0 p-4 bg-white rounded-2xl shadow-lg transform rotate-12 hover:rotate-6 transition-transform z-20">
      <IconBook className="w-12 h-12 text-blue-600" />
    </div>
    <div className="absolute bottom-0 left-4 p-4 bg-white rounded-2xl shadow-lg transform -rotate-6 hover:-rotate-3 transition-transform z-20">
      <IconGraduationCap className="w-12 h-12 text-indigo-600" />
    </div>
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-xl z-10">
      <IconBulb className="w-16 h-16 text-white" />
    </div>
  </div>
);

const IllustrationUCLV = () => (
  <div className="relative w-full h-full min-h-[200px] flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl"></div>
      <div className="relative z-10 flex flex-col items-center">
          <div className="bg-white p-6 rounded-full shadow-2xl mb-4 border-4 border-blue-50">
             <IconUniversity className="w-20 h-20 text-blue-800" />
          </div>
          <div className="flex gap-4">
             <span className="bg-white py-1 px-3 rounded-full text-xs font-bold text-gray-500 shadow-sm flex items-center gap-1">
               <IconStar className="w-3 h-3 text-yellow-500" /> Excelencia
             </span>
             <span className="bg-white py-1 px-3 rounded-full text-xs font-bold text-gray-500 shadow-sm flex items-center gap-1">
               <IconTrophy className="w-3 h-3 text-blue-500" /> Prestigio
             </span>
          </div>
      </div>
  </div>
);

const UCLVStats = () => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10">
    <div className="bg-white p-5 rounded-2xl text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
      <div className="bg-blue-50 w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-100 transition-colors">
        <IconBuilding className="w-6 h-6 text-blue-600" />
      </div>
      <div className="text-3xl font-extrabold text-gray-800">12</div>
      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">Facultades</div>
    </div>
    <div className="bg-white p-5 rounded-2xl text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
      <div className="bg-indigo-50 w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-3 group-hover:bg-indigo-100 transition-colors">
        <IconBook className="w-6 h-6 text-indigo-600" />
      </div>
      <div className="text-3xl font-extrabold text-gray-800">55</div>
      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">Carreras</div>
    </div>
    <div className="bg-white p-5 rounded-2xl text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
      <div className="bg-purple-50 w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-3 group-hover:bg-purple-100 transition-colors">
        <IconStar className="w-6 h-6 text-purple-600" />
      </div>
      <div className="text-3xl font-extrabold text-gray-800">31</div>
      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">Excelencia</div>
    </div>
    <div className="bg-white p-5 rounded-2xl text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
      <div className="bg-emerald-50 w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-3 group-hover:bg-emerald-100 transition-colors">
        <IconUser className="w-6 h-6 text-emerald-600" />
      </div>
      <div className="text-3xl font-extrabold text-gray-800">9.5k</div>
      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">Estudiantes</div>
    </div>
  </div>
);

// --- Shared Components ---

const Header = ({ title, showBack = false }: { title: string, showBack?: boolean }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  return (
    <div className="bg-white/80 backdrop-blur-xl text-gray-800 shadow-sm sticky top-0 z-30 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          {showBack && (
            <button onClick={() => navigate(-1)} className="mr-3 hover:bg-gray-100 p-2 rounded-full transition md:hidden text-blue-600">
              <IconArrowLeft className="w-6 h-6" />
            </button>
          )}
          <div className="flex flex-col">
            <h1 className="text-lg md:text-xl font-extrabold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent leading-none">
              {title}
            </h1>
            {showBack && <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider hidden md:block">Navegación</span>}
          </div>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-1">
          {[
            { path: '/home', label: 'Inicio', icon: IconHome },
            { path: '/careers', label: 'Carreras', icon: IconGear },
            { path: '/universities', label: 'Universidades', icon: IconUniversity },
            { path: '/guide', label: 'Guía', icon: IconClipboard },
            { path: '/about', label: 'Contactos', icon: IconPhone }
          ].map((item) => (
             <Link 
              key={item.path}
              to={item.path} 
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 border ${
                location.pathname.startsWith(item.path) 
                ? 'bg-blue-50 text-blue-700 border-blue-100' 
                : 'text-gray-500 hover:bg-gray-50 border-transparent hover:text-gray-900'
              }`}
            >
              <item.icon className={`w-4 h-4 ${location.pathname.startsWith(item.path) ? 'text-blue-600' : 'text-gray-400'}`} />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-white text-center py-12 mt-auto pb-32 md:pb-12 border-t border-slate-800">
    <div className="max-w-6xl mx-auto px-4">
      <div className="flex justify-center gap-6 mb-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
         <IconBook className="w-8 h-8" />
         <IconAtom className="w-8 h-8" />
         <IconGlobe className="w-8 h-8" />
      </div>
      <p className="font-bold text-xl tracking-tight mb-2">Orientación Vocacional UCLV</p>
      <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full mb-6"></div>
      <p className="text-sm text-slate-400">© Universidad Central "Marta Abreu" de Las Villas</p>
      <p className="text-xs text-slate-600 mt-2">Desarrollado para el futuro de Cuba</p>
    </div>
  </footer>
);

const BottomNav = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname.startsWith(path);
  
  const navItems = [
    { path: '/home', icon: IconHome, label: 'Inicio' },
    { path: '/careers', icon: IconGear, label: 'Carreras' },
    { path: '/universities', icon: IconUniversity, label: 'Univs' },
    { path: '/guide', icon: IconClipboard, label: 'Guía' },
  ];

  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 bg-white/90 backdrop-blur-lg border border-white/40 shadow-2xl rounded-2xl flex justify-between p-2 px-6 z-40 ring-1 ring-black/5">
      {navItems.map((item) => (
        <Link 
          key={item.path}
          to={item.path} 
          className={`relative flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 ${
            isActive(item.path) 
            ? 'text-white bg-blue-600 shadow-lg shadow-blue-500/30 -translate-y-2' 
            : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <item.icon className={`w-5 h-5 ${isActive(item.path) ? 'stroke-[2.5px]' : 'stroke-2'}`} />
          {isActive(item.path) && (
            <span className="absolute -bottom-6 text-[10px] font-bold text-blue-600 bg-white/80 px-2 rounded-full shadow-sm">
              {item.label}
            </span>
          )}
        </Link>
      ))}
    </div>
  );
};

// --- Sub-components for Career List ---
const CareerCard: React.FC<{ career: any }> = ({ career }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLongDescription = career.description.length > 200;

  return (
    <div className="group bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 border border-gray-100 hover:border-blue-200 flex flex-col h-full relative overflow-hidden">
      {/* Decorative background icon */}
      <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 group-hover:rotate-12 duration-500">
        <IconBriefcase className="w-32 h-32" />
      </div>

      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="bg-gray-50 p-3 rounded-2xl group-hover:bg-blue-50 group-hover:rotate-6 transition-all duration-300">
          <IconBook className="w-6 h-6 text-gray-400 group-hover:text-blue-500" />
        </div>
        {isLongDescription && (
           <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest bg-gray-50 px-2 py-1 rounded-md">Detallado</span>
        )}
      </div>
      
      <h3 className="font-bold text-gray-900 text-xl leading-tight group-hover:text-blue-700 transition-colors mb-2 relative z-10">{career.name}</h3>
      
      <p 
        className={`text-gray-600 text-base leading-relaxed flex-grow transition-all duration-300 relative z-10 ${!isExpanded ? 'line-clamp-4' : ''}`}
      >
        {career.description}
      </p>
      
      {isLongDescription && (
        <button 
          onClick={(e) => {
            e.preventDefault();
            setIsExpanded(!isExpanded);
          }}
          className="mt-4 text-blue-600 font-bold text-xs uppercase tracking-wider hover:text-blue-800 self-start focus:outline-none flex items-center gap-1 relative z-10 bg-blue-50/50 hover:bg-blue-100 px-3 py-1.5 rounded-full transition-colors"
        >
          {isExpanded ? 'Leer menos' : 'Leer más'}
          <IconChevronRight className={`w-3 h-3 transition-transform duration-300 ${isExpanded ? '-rotate-90' : 'rotate-90'}`} />
        </button>
      )}
    </div>
  );
};

// --- Views ---

const Welcome = () => {
  const navigate = useNavigate();
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-white">
      {/* Dynamic Background with SVG Patterns */}
      <div className="absolute inset-0 z-0 opacity-40">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
           <path d="M0 0 L100 0 L100 100 L0 100 Z" fill="#f8fafc" />
           <circle cx="10" cy="10" r="20" fill="#eff6ff" className="animate-blob" />
           <circle cx="90" cy="90" r="30" fill="#f5f3ff" className="animate-blob animation-delay-2000" />
           <circle cx="90" cy="10" r="15" fill="#fffbeb" className="animate-blob animation-delay-4000" />
        </svg>
      </div>
      
      <div className="relative z-10 max-w-5xl w-full flex flex-col md:flex-row items-center justify-center gap-12 p-8">
        <div className="order-2 md:order-1 flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold tracking-wider mb-6 animate-fade-in shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Guía de Orientación
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-slate-900 leading-[1.1]">
            Tu Futuro <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
              Comienza Aquí
            </span>
          </h1>
          
          <p className="text-slate-500 mb-10 max-w-lg text-lg leading-relaxed font-medium mx-auto md:mx-0">
            Descubre tu vocación, explora carreras y prepárate para el ingreso a la educación superior en Cuba con la guía oficial de la UCLV.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button 
              onClick={() => navigate('/home')}
              className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-blue-600 font-lg rounded-2xl focus:outline-none hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-500/30 transform hover:-translate-y-1"
            >
              <IconBook className="w-5 h-5 mr-2 opacity-80" />
              <span>Explorar Guía</span>
              <IconChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
             <button 
              onClick={() => navigate('/careers')}
              className="inline-flex items-center justify-center px-8 py-4 font-bold text-blue-700 bg-white border-2 border-blue-50 rounded-2xl hover:bg-blue-50 hover:border-blue-200 transition-all"
            >
              Ver Carreras
            </button>
          </div>
        </div>
        
        <div className="order-1 md:order-2 flex-1 flex justify-center animate-float">
           <IllustrationStudy />
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <div className="hidden md:block">
         <Header title="Orientación Vocacional" />
      </div>

      {/* Hero Poster */}
      <div className="bg-white m-4 md:m-6 rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-blue-900/5 relative overflow-hidden border border-white">
         <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-blue-50/50 via-white to-purple-50/50"></div>
         {/* Abstract Shapes */}
         <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-100 to-transparent rounded-bl-full opacity-60"></div>
         <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-purple-100 to-transparent rounded-tr-full opacity-60"></div>
         
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
               <div className="flex items-center gap-2 mb-4">
                  <span className="bg-orange-100 text-orange-700 p-2 rounded-lg">
                     <IconUser className="w-5 h-5" />
                  </span>
                  <span className="text-gray-500 font-bold uppercase tracking-widest text-xs">Panel del Estudiante</span>
               </div>
               <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
                  Construye tu <span className="text-blue-600">camino</span> profesional.
               </h2>
               <p className="text-gray-500 text-lg mb-6">Accede a información actualizada, planes de estudio y requisitos de ingreso.</p>
               
               <div className="flex gap-3">
                  <div className="flex -space-x-3">
                     {[1,2,3].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full bg-white border-2 border-white shadow-md flex items-center justify-center text-xs font-bold text-gray-400">
                           <IconUser className="w-6 h-6 bg-gray-100 rounded-full text-gray-400" />
                        </div>
                     ))}
                  </div>
                  <div className="text-sm flex flex-col justify-center">
                     <span className="font-bold text-gray-900">Únete a miles</span>
                     <span className="text-gray-500 text-xs">de estudiantes informados</span>
                  </div>
               </div>
            </div>

            {/* Visual Card - REDESIGNED */}
            <div className="hidden md:block w-72 bg-gradient-to-br from-blue-600 to-indigo-800 rounded-3xl shadow-2xl shadow-blue-600/30 p-6 text-white relative transform rotate-2 hover:rotate-0 transition-transform duration-500">
               <div className="absolute top-4 right-4 bg-white/20 p-2 rounded-full backdrop-blur-sm">
                  <IconTarget className="w-6 h-6 text-white" />
               </div>
               <div className="mt-6 mb-8">
                  <span className="block text-blue-200 text-xs font-bold uppercase tracking-widest mb-2">Tu Ruta</span>
                  <span className="text-2xl font-bold leading-tight block">Proceso de Ingreso y Matrícula</span>
               </div>
               
               {/* Timeline Steps */}
               <div className="space-y-4 relative">
                  <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-blue-400/30"></div>
                  
                  <div className="flex items-center gap-3 relative z-10">
                     <div className="w-6 h-6 rounded-full bg-white text-blue-600 flex items-center justify-center font-bold text-xs shadow-sm">1</div>
                     <div>
                        <span className="block text-xs text-blue-200 uppercase font-bold">Momento 1</span>
                        <span className="block font-bold text-sm">Obtención de Plaza</span>
                     </div>
                  </div>
                  
                  <div className="flex items-center gap-3 relative z-10">
                     <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-white text-white flex items-center justify-center font-bold text-xs shadow-sm">2</div>
                     <div>
                        <span className="block text-xs text-blue-200 uppercase font-bold">Momento 2</span>
                        <span className="block font-bold text-sm">Matrícula</span>
                     </div>
                  </div>
               </div>
               
               <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-blue-200 font-medium">Información General</span>
                   <Link to="/guide" className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors">
                     <IconChevronRight className="w-4 h-4 text-white" />
                   </Link>
               </div>
            </div>
         </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 relative z-20 flex-grow w-full space-y-10 pb-8">
        
        {/* Featured Card */}
        <Link to="/guide" className="block group">
           <div className="bg-gradient-to-r from-gray-900 to-slate-800 rounded-3xl shadow-xl overflow-hidden relative p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 transform transition hover:scale-[1.01]">
              <div className="absolute top-0 right-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
                 <IconClipboard className="absolute -right-10 -bottom-10 w-64 h-64 text-white transform rotate-12" />
              </div>
              
              <div className="relative z-10 flex-1">
                 <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-white/90 text-xs font-bold uppercase tracking-wider mb-4 border border-white/10">
                    <IconStar className="w-3 h-3 text-yellow-400" />
                    Destacado
                 </div>
                 <h3 className="text-3xl font-extrabold text-white mb-3">Guía de Ingreso</h3>
                 <p className="text-slate-300 text-lg max-w-xl">Domina el proceso de ingreso: fechas clave, llenado de boletas y consejos de expertos para asegurar tu plaza.</p>
              </div>
              
              <div className="relative z-10">
                 <span className="inline-flex items-center justify-center bg-white text-slate-900 px-8 py-4 rounded-xl font-bold shadow-lg group-hover:bg-blue-50 transition-colors">
                    Leer Guía
                    <IconChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                 </span>
              </div>
           </div>
        </Link>

        {/* Categories Grid */}
        <div>
          <h3 className="font-extrabold text-gray-800 text-2xl mb-8 flex items-center gap-3">
             <div className="bg-blue-100 p-2 rounded-xl text-blue-600">
                <IconTarget className="w-6 h-6" />
             </div>
             Explora por Categoría
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { to: "/careers", icon: IconGear, label: "Carreras", desc: "Planes y perfiles", color: "text-indigo-600", bg: "bg-indigo-50", border: "border-indigo-100" },
              { to: "/universities", icon: IconUniversity, label: "Universidades", desc: "Centros del país", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
              { to: "/guide", icon: IconBulb, label: "Consejos", desc: "Tips de ingreso", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100" },
              { to: "/about", icon: IconPhone, label: "Contactos", desc: "Ayuda directa", color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100" },
            ].map((item, idx) => (
              <Link key={idx} to={item.to} className={`group bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center text-center h-48 border ${item.border} relative overflow-hidden`}>
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-b from-transparent to-${item.bg.split('-')[1]}-50/30`}></div>
                <div className={`${item.bg} p-4 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                  <item.icon className={`w-8 h-8 ${item.color}`} />
                </div>
                <span className="font-bold text-gray-800 text-lg mb-1">{item.label}</span>
                <span className="text-xs text-gray-400 font-medium">{item.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Footer />
      <BottomNav />
    </div>
  );
};

const GuideList = () => {
  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      <Header title="Guía de Orientación" showBack />
      <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-6 flex-grow w-full animate-fade-in">
        
        {/* Visual Timeline Header */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-8 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-bl-full -mr-16 -mt-16 opacity-50"></div>
            <div className="relative z-10">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Tu ruta al éxito</h2>
                <div className="flex flex-col md:flex-row gap-6 md:gap-4 justify-between relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-6 left-10 right-10 h-1 bg-gray-100 -z-10"></div>
                    
                    {[
                        { step: 1, label: "Vocación", icon: IconBulb, color: "bg-yellow-100 text-yellow-600" },
                        { step: 2, label: "Información", icon: IconSearch, color: "bg-blue-100 text-blue-600" },
                        { step: 3, label: "Selección", icon: IconClipboard, color: "bg-indigo-100 text-indigo-600" },
                        { step: 4, label: "Ingreso", icon: IconGraduationCap, color: "bg-emerald-100 text-emerald-600" }
                    ].map((item) => (
                        <div key={item.step} className="flex md:flex-col items-center gap-4 md:gap-3 bg-white md:bg-transparent p-2 rounded-xl">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${item.color}`}>
                                <item.icon className="w-6 h-6" />
                            </div>
                            <div className="text-left md:text-center">
                                <span className="block text-xs font-bold text-gray-400 uppercase">Paso {item.step}</span>
                                <span className="block font-bold text-gray-800">{item.label}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {GUIDE_SECTIONS.map((section, index) => (
          <div 
            key={section.id} 
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <details className="group">
              <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-5 bg-white hover:bg-gray-50 transition-colors relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex items-center gap-5">
                  <div className="bg-slate-50 text-slate-500 p-3 rounded-xl shadow-sm group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    {section.icon ? getIcon(section.icon, "w-6 h-6") : <IconBook className="w-6 h-6" />}
                  </div>
                  <span className="font-bold text-lg text-gray-800 group-hover:text-blue-700 transition-colors">{section.title}</span>
                </div>
                <span className="transition-transform duration-300 group-open:rotate-180 bg-gray-100 p-2 rounded-full text-gray-500">
                  <IconChevronRight className="w-5 h-5 rotate-90 group-open:rotate-0" />
                </span>
              </summary>
              <div className="text-gray-600 border-t border-gray-100 p-6 bg-slate-50/30 leading-relaxed">
                {section.content.map((item, idx) => {
                  if (typeof item === 'string') {
                    return (
                      <div key={idx} className="flex gap-4 mb-4 last:mb-0">
                         <div className="hidden md:block w-1 h-full min-h-[1.5rem] bg-gray-200 rounded-full"></div>
                         <p className="text-justify">{item}</p>
                      </div>
                    );
                  } else {
                    return (
                      <div key={idx} className="flex flex-col md:flex-row gap-4 mb-4 last:mb-0 bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-blue-200 transition-colors">
                         <div className="flex-shrink-0 bg-blue-50 w-12 h-12 flex items-center justify-center rounded-xl text-blue-600 self-start">
                            {item.icon ? getIcon(item.icon, "w-6 h-6") : <IconTarget className="w-6 h-6" />}
                         </div>
                         <div>
                            {item.title && <h4 className="font-bold text-gray-800 mb-1 text-lg">{item.title}</h4>}
                            <p className="text-gray-600 text-sm leading-relaxed text-justify">{item.text}</p>
                         </div>
                      </div>
                    );
                  }
                })}
              </div>
            </details>
          </div>
        ))}
      </div>
      <Footer />
      <BottomNav />
    </div>
  );
};

const CareersCategories = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<'uclv' | 'other'>('uclv');

  const allCareers = useMemo(() => {
    return CAREER_CATEGORIES.flatMap(cat => 
      cat.careers.map(career => ({
        ...career,
        categoryName: cat.title,
        categoryId: cat.id,
        type: cat.type
      }))
    );
  }, []);

  const filteredCareers = useMemo(() => {
    if (!searchTerm) return [];
    const lowerTerm = searchTerm.toLowerCase();
    return allCareers.filter(career => 
      career.name.toLowerCase().includes(lowerTerm) || 
      career.description.toLowerCase().includes(lowerTerm)
    );
  }, [searchTerm, allCareers]);

  const uclvCategories = CAREER_CATEGORIES.filter(c => c.type === 'uclv');
  const otherCategories = CAREER_CATEGORIES.filter(c => c.type === 'other');

  const currentCategories = activeTab === 'uclv' ? uclvCategories : otherCategories;

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      <Header title="Áreas de Estudio" showBack />
      <div className="max-w-5xl mx-auto p-4 md:p-8 flex-grow w-full">
        
        {/* Search Bar with visual flair */}
        <div className="mb-8 relative z-20 sticky top-20">
          <div className="relative group max-w-2xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-white rounded-2xl shadow-xl flex items-center">
                <div className="pl-4 text-gray-400">
                    <IconSearch className="h-6 w-6" />
                </div>
                <input
                type="text"
                className="block w-full px-4 py-4 bg-transparent border-none text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-0 text-lg font-medium"
                placeholder="Busca tu carrera ideal..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                <button 
                    onClick={() => setSearchTerm('')}
                    className="pr-4 text-gray-400 hover:text-red-500 transition"
                >
                    <IconX className="h-6 w-6" />
                </button>
                )}
            </div>
          </div>
        </div>

        {/* Content Area */}
        {searchTerm ? (
          <div className="animate-fade-in">
            <h3 className="text-lg font-bold text-gray-700 mb-6 px-1 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-lg text-sm">{filteredCareers.length}</span>
              Resultados encontrados
            </h3>
            
            {filteredCareers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCareers.map((career) => (
                  <CareerCard key={career.id} career={career} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-3xl shadow-sm border border-gray-100">
                <div className="bg-gray-50 p-6 rounded-full mb-4">
                  <IconSearch className="w-10 h-10 text-gray-300" />
                </div>
                <p className="text-gray-500 font-medium text-lg">No encontramos coincidencias para "{searchTerm}"</p>
                <button 
                  onClick={() => setSearchTerm('')}
                  className="mt-6 text-blue-600 font-bold hover:underline"
                >
                  Ver todas las categorías
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8 animate-fade-in">
             
             {/* Tabs */}
             <div className="flex justify-center mb-8">
               <div className="bg-white p-1 rounded-xl shadow-sm border border-gray-100 inline-flex">
                 <button
                   onClick={() => setActiveTab('uclv')}
                   className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                     activeTab === 'uclv' 
                     ? 'bg-blue-600 text-white shadow-md' 
                     : 'text-gray-500 hover:bg-gray-50'
                   }`}
                 >
                   Carreras UCLV
                 </button>
                 <button
                   onClick={() => setActiveTab('other')}
                   className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                     activeTab === 'other' 
                     ? 'bg-indigo-600 text-white shadow-md' 
                     : 'text-gray-500 hover:bg-gray-50'
                   }`}
                 >
                   Otras Universidades
                 </button>
               </div>
             </div>

             <div className="relative">
               <div className="flex items-center gap-4 mb-8">
                  <div className={`p-2 rounded-xl text-white ${activeTab === 'uclv' ? 'bg-blue-600' : 'bg-indigo-600'}`}>
                     {activeTab === 'uclv' ? <IconUniversity className="w-8 h-8" /> : <IconGlobe className="w-8 h-8" />}
                  </div>
                  <div>
                     <h3 className="text-2xl font-extrabold text-gray-900">
                       {activeTab === 'uclv' ? 'Listado de carreras' : 'Centros de Educación Superior'}
                     </h3>
                     <p className="text-gray-500 text-sm">
                       {activeTab === 'uclv' 
                         ? 'Carreras estudiadas en la Universidad Central "Marta Abreu" de Las Villas' 
                         : 'Carreras disponibles en otros centros universitarios del país'}
                     </p>
                  </div>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {currentCategories.map((cat, idx) => (
                  <Link 
                    key={cat.id} 
                    to={`/careers/${cat.id}`}
                    className={`group flex items-center bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden ${
                      activeTab === 'uclv' ? 'hover:border-blue-200' : 'hover:border-indigo-200'
                    }`}
                  >
                    {/* Clipart Background */}
                    <div className="absolute right-0 bottom-0 transform translate-x-1/4 translate-y-1/4">
                       <div className={`w-24 h-24 rounded-full opacity-50 transition-colors ${
                         activeTab === 'uclv' ? 'bg-blue-50 group-hover:bg-blue-100' : 'bg-indigo-50 group-hover:bg-indigo-100'
                       }`}></div>
                    </div>

                    <div className={`bg-white border border-gray-100 p-3 rounded-xl mr-5 shadow-sm relative z-10 transition-all duration-300 ${
                      activeTab === 'uclv' 
                      ? 'text-blue-600 group-hover:bg-blue-600 group-hover:text-white' 
                      : 'text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white'
                    }`}>
                      {getIcon(cat.icon, "w-8 h-8")}
                    </div>
                    <div className="flex-1 min-w-0 relative z-10">
                      <h3 className={`font-bold text-gray-800 text-lg transition-colors leading-tight mb-1 ${
                        activeTab === 'uclv' ? 'group-hover:text-blue-700' : 'group-hover:text-indigo-700'
                      }`}>{cat.title}</h3>
                      <div className="flex items-center gap-1 text-xs text-gray-400 font-medium">
                         <IconBook className="w-3 h-3" />
                         <span>{cat.careers.length} carreras</span>
                      </div>
                    </div>
                    <IconChevronRight className={`w-5 h-5 transition relative z-10 ${
                      activeTab === 'uclv' 
                      ? 'text-gray-300 group-hover:text-blue-500 group-hover:translate-x-1' 
                      : 'text-gray-300 group-hover:text-indigo-500 group-hover:translate-x-1'
                    }`} />
                  </Link>
                ))}
               </div>
             </div>
          </div>
        )}
      </div>
      <Footer />
      <BottomNav />
    </div>
  );
};

const CareerList = () => {
  const { categoryId } = useParams();
  const category = CAREER_CATEGORIES.find(c => c.id === categoryId);

  if (!category) {
    return (
      <div className="bg-slate-50 min-h-screen flex flex-col">
        <Header title="Categoría no encontrada" showBack />
        <div className="flex-grow flex items-center justify-center p-8 text-center">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <IconX className="w-12 h-12 text-red-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">Categoría no encontrada</h3>
                <p className="text-gray-500">La categoría que buscas no existe o ha sido movida.</p>
                <Link to="/careers" className="inline-block mt-6 text-blue-600 font-bold hover:underline">Volver a Carreras</Link>
            </div>
        </div>
        <Footer />
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col animate-fade-in">
      <Header title={category.title} showBack />
      <div className="max-w-5xl mx-auto p-4 md:p-8 flex-grow w-full">
         
         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-8 relative overflow-hidden flex flex-col md:flex-row items-center gap-6">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-bl-full -mr-16 -mt-16 opacity-50 pointer-events-none"></div>
            
            <div className="bg-blue-50 p-6 rounded-2xl text-blue-600 shadow-inner relative z-10">
               {getIcon(category.icon, "w-10 h-10")}
            </div>
            <div className="text-center md:text-left relative z-10">
               <h2 className="text-3xl font-extrabold text-gray-900 mb-2">{category.title}</h2>
               <p className="text-gray-500 font-medium text-lg">Explora los perfiles profesionales y campos de acción.</p>
               <div className="mt-4 inline-flex items-center gap-2 bg-blue-100/50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                  <IconBook className="w-4 h-4" />
                  {category.careers.length} Programas de Estudio
               </div>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {category.careers.map((career, idx) => (
              <div key={career.id} style={{ animationDelay: `${idx * 100}ms` }} className="animate-fade-in">
                  <CareerCard career={career} />
              </div>
            ))}
         </div>
      </div>
      <Footer />
      <BottomNav />
    </div>
  );
};

// Renamed from UCLVPage to Universities as it is now the main view
const Universities = () => {
  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      <Header title="Universidades" showBack={false} />
      
      {/* Hero Section */}
      <div className="relative bg-white border-b border-gray-100 overflow-hidden">
         <div className="absolute inset-0 bg-blue-50/50"></div>
         <div className="max-w-6xl mx-auto px-6 py-12 md:py-16 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left flex-1">
                <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide mb-4">
                    <IconUniversity className="w-4 h-4" />
                    Alma Mater
                </span>
                <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-2 leading-tight">
                    Universidad Central
                </h1>
                <h2 className="text-2xl md:text-3xl font-light text-slate-500 mb-6">
                    "Marta Abreu" de Las Villas
                </h2>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                   <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100 text-sm font-bold text-gray-600 flex items-center gap-2">
                      <IconMapPin className="w-4 h-4 text-red-500" /> Santa Clara, Villa Clara
                   </div>
                </div>
            </div>
            
            <div className="flex-1 w-full max-w-sm">
               <IllustrationUCLV />
            </div>
         </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 md:p-8 flex-grow w-full -mt-6 relative z-20">
        
        <UCLVStats />
        
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-10">
          <div className="p-8 md:p-10 space-y-12">
            
            <section className="animate-fade-in">
              <div className="flex items-start gap-5">
                <div className="bg-blue-50 p-3 rounded-2xl text-blue-600 shrink-0">
                  <IconBook className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Historia y Excelencia</h2>
                  <p className="text-gray-600 text-lg leading-relaxed text-justify">
                    {UCLV_DATA.history}
                  </p>
                </div>
              </div>
            </section>

            <section className="animate-fade-in" style={{ animationDelay: '100ms' }}>
               <div className="flex items-start gap-5">
                <div className="bg-indigo-50 p-3 rounded-2xl text-indigo-600 shrink-0">
                  <IconUniversity className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Estructura y Facultades</h2>
                  <p className="text-gray-600 text-lg leading-relaxed text-justify mb-6">
                    {UCLV_DATA.structure}
                  </p>
                  
                  <div className="bg-slate-50 rounded-2xl p-6 border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                       <IconCertificate className="w-5 h-5 text-indigo-500" />
                       Áreas de Estudio en la UCLV
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                       {CAREER_CATEGORIES.filter(c => c.type === 'uclv').map(cat => (
                          <div key={cat.id} className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                             <div className="bg-indigo-50 text-indigo-600 p-2 rounded-lg">
                                {getIcon(cat.icon, "w-4 h-4")}
                             </div>
                             <span className="text-sm font-medium text-gray-700">{cat.title}</span>
                          </div>
                       ))}
                    </div>
                    <div className="mt-6 text-center">
                       <Link to="/careers" className="inline-flex items-center text-indigo-600 font-bold hover:underline text-sm">
                          Ver todas las carreras detalladas <IconChevronRight className="w-4 h-4" />
                       </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="animate-fade-in" style={{ animationDelay: '200ms' }}>
              <div className="flex items-start gap-5">
                <div className="bg-purple-50 p-3 rounded-2xl text-purple-600 shrink-0">
                  <IconTarget className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Misión</h2>
                  <p className="text-gray-600 text-lg leading-relaxed text-justify">
                    {UCLV_DATA.mission}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Other Universities Section */}
        <div className="mb-12">
            <h3 className="text-2xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
                <div className="bg-emerald-100 p-2 rounded-xl text-emerald-600">
                    <IconGlobe className="w-6 h-6" />
                </div>
                Otras Universidades Cubanas
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {UNIVERSITIES.map((group, idx) => (
                    <div key={idx} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
                        <div className={`p-4 font-bold text-white text-center ${
                            group.ministry.includes('MES') ? 'bg-blue-600' : 
                            group.ministry.includes('MINSAP') ? 'bg-emerald-600' : 'bg-slate-600'
                        }`}>
                            {group.ministry.includes('MES') ? 'Ministerio de Educación Superior' : 
                             group.ministry.includes('MINSAP') ? 'Ciencias Médicas' : group.ministry}
                        </div>
                        <div className="p-6">
                            <ul className="space-y-3">
                                {group.universities.map((uni, i) => {
                                    const isUCLV = uni.includes('Universidad Central') || uni.includes('Marta Abreu');
                                    return (
                                        <li key={i} className={`text-sm flex items-start gap-2 ${isUCLV ? 'font-bold text-blue-700 bg-blue-50 p-2 rounded-lg -mx-2' : 'text-gray-600'}`}>
                                            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${isUCLV ? 'bg-blue-600' : 'bg-gray-300'}`}></span>
                                            {uni}
                                            {isUCLV && <IconStar className="w-4 h-4 text-yellow-500 ml-auto shrink-0" />}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </div>
      <Footer />
      <BottomNav />
    </div>
  );
};


// Renamed from Universities to UniversityList
const UniversityList = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedProvince, setSelectedProvince] = useState('Todas');

  const provinces = [
    'Pinar del Río', 'Artemisa', 'La Habana', 'Mayabeque', 'Matanzas', 
    'Cienfuegos', 'Villa Clara', 'Sancti Spíritus', 'Ciego de Ávila', 
    'Camagüey', 'Las Tunas', 'Holguín', 'Granma', 'Santiago de Cuba', 
    'Guantánamo', 'Isla de la Juventud'
  ];

  const getProvince = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('pinar del río')) return 'Pinar del Río';
    if (n.includes('artemisa')) return 'Artemisa';
    if (n.includes('isla de la juventud')) return 'Isla de la Juventud';
    if (n.includes('agraria de la habana')) return 'Mayabeque';
    if (n.includes('mayabeque')) return 'Mayabeque';
    if (n.includes('matanzas')) return 'Matanzas';
    if (n.includes('cienfuegos')) return 'Cienfuegos';
    if (n.includes('villa clara') || n.includes('las villas')) return 'Villa Clara';
    if (n.includes('sancti spíritus')) return 'Sancti Spíritus';
    if (n.includes('ciego de ávila')) return 'Ciego de Ávila';
    if (n.includes('camagüey')) return 'Camagüey';
    if (n.includes('las tunas')) return 'Las Tunas';
    if (n.includes('holguín') || n.includes('moa')) return 'Holguín';
    if (n.includes('granma')) return 'Granma';
    if (n.includes('santiago de cuba') || n.includes('oriente')) return 'Santiago de Cuba';
    if (n.includes('guantánamo')) return 'Guantánamo';
    
    if (n.includes('la habana') || 
        n.includes('cujae') || 
        n.includes('ciencias informáticas') || 
        n.includes('varona') || 
        n.includes('fajardo') || 
        n.includes('latinoamericana de medicina') || 
        n.includes('artes') || 
        n.includes('relaciones internacionales') ||
        n.includes('pcc') ||
        n.includes('minint') ||
        n.includes('cuadros') ||
        n.includes('militares') 
       ) return 'La Habana';
       
    return 'Otras'; 
  };

  const currentUniversities = UNIVERSITIES[activeTab].universities;

  const filteredUniversities = useMemo(() => {
    if (selectedProvince === 'Todas') return currentUniversities;
    return currentUniversities.filter(uni => getProvince(uni) === selectedProvince);
  }, [currentUniversities, selectedProvince]);

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      <Header title="Otras Universidades" showBack />
      
      <div className="bg-white border-b border-gray-200 sticky top-14 md:top-[64px] z-20 shadow-sm/50 backdrop-blur-md bg-white/90">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto md:justify-center no-scrollbar py-3">
            {UNIVERSITIES.map((group, idx) => (
              <button
                key={idx}
                onClick={() => { setActiveTab(idx); setSelectedProvince('Todas'); }}
                className={`whitespace-nowrap py-2 px-6 rounded-full text-sm font-bold transition-all duration-300 focus:outline-none ${
                  activeTab === idx 
                    ? 'bg-blue-600 text-white shadow-md transform scale-105' 
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {group.ministry.replace('Adscritas al ', '').replace('Adscrita al ', '')}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 mt-8 w-full">
         <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-200 flex items-center gap-3">
            <div className="bg-blue-50 p-2.5 rounded-xl text-blue-500">
               <IconMapPin className="w-5 h-5" />
            </div>
            <div className="flex-grow flex flex-col relative">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-0.5">Filtrar por Provincia</label>
              <select 
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                className="w-full bg-transparent font-bold text-gray-800 outline-none text-sm cursor-pointer appearance-none py-1 pr-8"
                style={{ backgroundImage: 'none' }} 
              >
                <option value="Todas">Todas las provincias</option>
                {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                <option value="Otras">Otras / Nacional</option>
              </select>
               <IconChevronRight className="w-4 h-4 text-gray-400 absolute right-0 bottom-2 pointer-events-none rotate-90" />
            </div>
         </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 md:p-8 flex-grow w-full pt-6">
        {filteredUniversities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
            {filteredUniversities.map((uni, idx) => (
              uni.includes("Universidad Central Marta Abreu de Las Villas") ? (
                <Link to="/universities" key={idx} className="bg-blue-50 p-5 rounded-2xl shadow-sm border border-blue-200 flex items-start hover:shadow-lg transition-all duration-300 hover:bg-blue-100 cursor-pointer group hover:-translate-y-1">
                  <span className="bg-blue-600 text-white p-2 rounded-xl mt-0.5 flex-shrink-0 mr-3 group-hover:bg-blue-700 shadow-md">
                    <IconStar className="w-5 h-5" />
                  </span>
                  <div className="flex-grow">
                    <span className="text-blue-900 text-sm font-bold leading-snug block mb-1">{uni}</span>
                    <span className="text-xs text-blue-600 font-medium">Click para detalles</span>
                  </div>
                  <IconChevronRight className="text-blue-400 w-5 h-5 mt-1" />
                </Link>
              ) : (
                <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center hover:shadow-md transition-all hover:border-blue-100">
                  <span className="bg-gray-50 text-gray-400 p-2 rounded-xl flex-shrink-0 mr-3">
                    <IconGraduationCap className="w-5 h-5" />
                  </span>
                  <span className="text-gray-700 text-sm font-bold leading-snug">{uni}</span>
                </div>
              )
            ))}
          </div>
        ) : (
           <div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-3xl shadow-sm border border-gray-100 border-dashed">
                <div className="bg-slate-50 p-4 rounded-full mb-4">
                  <IconSearch className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500 font-medium text-base mb-2">No hay universidades en <span className="font-bold text-gray-800">{selectedProvince}</span>.</p>
                <button 
                  onClick={() => setSelectedProvince('Todas')}
                  className="text-blue-600 font-bold hover:underline text-sm px-4 py-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  Limpiar filtros
                </button>
           </div>
        )}
      </div>
      <Footer />
      <BottomNav />
    </div>
  );
};

const About = () => {
  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      <Header title="Contactos" showBack />
      <div className="max-w-2xl mx-auto p-6 md:p-12 flex-grow w-full flex items-center">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl text-center border border-gray-100 w-full relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
          
          <div className="inline-block p-5 rounded-2xl bg-blue-50 mb-6 shadow-sm">
             <IconBook className="w-10 h-10 text-blue-600" />
          </div>
          
          <div className="space-y-6 mb-10">
             <div className="p-6 bg-slate-50 rounded-2xl">
                <h3 className="font-bold text-gray-400 mb-2 text-xs uppercase tracking-widest">Elaborado por</h3>
                <p className="text-gray-900 font-extrabold text-2xl tracking-tight">GOVP - UCLV</p>
                <p className="text-blue-600 font-medium text-sm mt-1">Gabinete de Orientación Vocacional y Profesional</p>
             </div>
          </div>
          
          <a href="tel:42281108" className="block w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-5 rounded-2xl shadow-lg shadow-blue-500/30 transform hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-4 group">
            <div className="bg-white/20 p-2.5 rounded-xl group-hover:bg-white/30 transition-colors">
              <IconPhone className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h4 className="font-bold text-blue-100 text-xs uppercase tracking-wider mb-0.5">Contacto CIP Villa Clara</h4>
              <p className="font-mono text-2xl font-bold tracking-wider leading-none">42281108</p>
            </div>
          </a>
          
          <div className="mt-10 pt-6 border-t border-gray-100">
             <p className="text-sm text-gray-400 text-justify leading-relaxed">
            Esta aplicación web tiene como objetivo facilitar la información sobre el ingreso a la educación superior en Cuba, basada en las resoluciones del MES y la dirección de ingreso de la UCLV.
          </p>
          </div>
        </div>
      </div>
      <Footer />
      <BottomNav />
    </div>
  );
};

// --- Main App Component ---

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans text-gray-900 selection:bg-blue-100 selection:text-blue-900">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/home" element={<Home />} />
          <Route path="/guide" element={<GuideList />} />
          <Route path="/careers" element={<CareersCategories />} />
          <Route path="/careers/:categoryId" element={<CareerList />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/universities/list" element={<UniversityList />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;