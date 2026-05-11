/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, CheckCircle2, Phone, Mail, MapPin, Globe, Share2, Instagram, Facebook, Camera } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

// --- Types & Data ---

interface Project {
  id: string;
  title: string;
  category: 'Remodelação' | 'Estrutural' | 'Acabamentos';
  image: string;
  gallery: string[];
  description: string;
}

const globImages = import.meta.glob('/public/assets/pj*/*.{jpeg,jpg,png}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

function getGalleryForProject(projectId: string): string[] {
  const images = Object.keys(globImages)
    .filter(path => path.includes(`/${projectId}/`))
    .map(path => globImages[path]);
    
  return images.sort((a, b) => {
    // Extract numbers from filenames for natural sorting (e.g., 1.jpeg, 2.after.jpeg, 10.jpeg)
    // The glob keys look like: /public/assets/pj1/1.jpeg
    const aName = a.split('/').pop() || '';
    const bName = b.split('/').pop() || '';
    
    // Parse the first number found in the filename
    const numA = parseInt(aName.match(/\d+/)?.[0] || '0', 10);
    const numB = parseInt(bName.match(/\d+/)?.[0] || '0', 10);
    
    if (numA !== numB) {
      return numA - numB;
    }
    // If numbers are the same (e.g. 1.jpeg and 1.after.jpeg), sort alphabetically
    return aName.localeCompare(bName);
  });
}

const PROJECTS: Project[] = [
  {
    id: 'pj1',
    title: 'Projeto 1 - Transformação Completa',
    category: 'Remodelação',
    image: getGalleryForProject('pj1').slice(-1)[0] || '/assets/pj1/1.jpeg',
    gallery: getGalleryForProject('pj1'),
    description: 'Trabalhos de remodelação com fotografias do antes e depois.'
  },
  {
    id: 'pj2',
    title: 'Projeto 2 - Interiores',
    category: 'Acabamentos',
    image: getGalleryForProject('pj2').slice(-1)[0] || '/assets/pj2/1.jpeg',
    gallery: getGalleryForProject('pj2'),
    description: 'Acabamentos e detalhes de interiores.'
  },
  {
    id: 'pj3',
    title: 'Projeto 3 - Espaços Exteriores',
    category: 'Estrutural',
    image: getGalleryForProject('pj3').slice(-1)[0] || '/assets/pj3/1.jpeg',
    gallery: getGalleryForProject('pj3'),
    description: 'Intervenção e estruturação de áreas.'
  },
  {
    id: 'pj4',
    title: 'Projeto 4 - Detalhes Construtivos',
    category: 'Acabamentos',
    image: getGalleryForProject('pj4').slice(-1)[0] || '/assets/pj4/1.jpeg',
    gallery: getGalleryForProject('pj4'),
    description: 'Foco na qualidade dos materiais e execução.'
  },
  {
    id: 'pj5',
    title: 'Projeto 5 - Renovação',
    category: 'Remodelação',
    image: getGalleryForProject('pj5').slice(-1)[0] || '/assets/pj5/1.jpeg',
    gallery: getGalleryForProject('pj5'),
    description: 'Evolução de obra e acabamentos finais.'
  },
  {
    id: 'pj6',
    title: 'Projeto 6 - Estrutura e Isolamento',
    category: 'Estrutural',
    image: getGalleryForProject('pj6').slice(-1)[0] || '/assets/pj6/1.jpeg',
    gallery: getGalleryForProject('pj6'),
    description: 'Fases avançadas de construção e isolamento.'
  },
  {
    id: 'pj7',
    title: 'Projeto 7 - Obra Geral',
    category: 'Remodelação',
    image: getGalleryForProject('pj7').slice(-1)[0] || '/assets/pj7/1.jpeg',
    gallery: getGalleryForProject('pj7'),
    description: 'Vários registos da evolução e progresso da obra.'
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Portfólio', path: '/portfolio' },
    { name: 'Serviços', path: '/servicos' },
    { name: 'Contacto', path: '/contacto' },
  ];

  return (
    <nav className="sticky top-0 w-full z-50 bg-surface-container-lowest border-b border-outline-variant shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center group">
          <img src="/assets/original-logo.png" alt="JMR Construções" className="h-12 md:h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-300" />
          <span className="sr-only">JMR Construções</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-sans font-medium text-sm transition-colors duration-200 relative py-1 ${
                location.pathname === link.path 
                  ? 'text-accent-orange' 
                  : 'text-on-surface-variant hover:text-accent-orange'
              }`}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-orange"
                />
              )}
            </Link>
          ))}
          <Link 
            to="/contacto" 
            className="bg-accent-orange text-white px-6 py-2.5 font-display font-semibold text-xs uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all duration-200"
          >
            Iniciar o Seu Projecto
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary-construction" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface-container-lowest border-t border-outline-variant overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`font-sans font-semibold text-lg ${
                    location.pathname === link.path ? 'text-accent-orange' : 'text-on-surface'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/contacto"
                onClick={() => setIsOpen(false)}
                className="bg-accent-orange text-white px-6 py-3 font-display font-semibold text-center uppercase tracking-widest"
              >
                Pedir Orçamento
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-surface-container border-t border-outline-variant mt-auto">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="mb-6">
            <img src="/assets/original-logo.png" alt="JMR Construções" className="h-12 md:h-14 w-auto object-contain" />
          </div>
          <p className="text-on-surface-variant max-w-sm mb-6 leading-relaxed">
            © 2024 JMR Construções. Especialistas em construção e remodelações no Algarve.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-on-surface-variant hover:text-accent-orange transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-on-surface-variant hover:text-accent-orange transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-on-surface-variant hover:text-accent-orange transition-colors"><Share2 className="w-5 h-5" /></a>
          </div>
        </div>
        <div>
          <h4 className="font-display font-bold text-primary-construction uppercase tracking-wider mb-6 text-sm">Empresa</h4>
          <ul className="space-y-4">
            <li><Link to="/" className="text-on-surface-variant hover:text-accent-orange transition-colors">Início</Link></li>
            <li><Link to="/portfolio" className="text-on-surface-variant hover:text-accent-orange transition-colors">Portfólio</Link></li>
            <li><Link to="/servicos" className="text-on-surface-variant hover:text-accent-orange transition-colors">Serviços</Link></li>
            <li><Link to="/contacto" className="text-on-surface-variant hover:text-accent-orange transition-colors">Contacto</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold text-primary-construction uppercase tracking-wider mb-6 text-sm">Contacto</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-on-surface-variant text-sm">
              <MapPin className="w-5 h-5 text-accent-orange shrink-0" />
              <span>Vila Nova de Cacela, 8900-027 · Vila Real de Santo António</span>
            </li>
            <li className="flex items-center gap-3 text-on-surface-variant text-sm">
              <Phone className="w-5 h-5 text-accent-orange shrink-0" />
              <a href="https://wa.me/351926117186" className="hover:text-accent-orange transition-colors">+351 926 117 186</a>
            </li>
            <li className="flex items-center gap-3 text-on-surface-variant text-sm">
              <Mail className="w-5 h-5 text-accent-orange shrink-0" />
              <a href="mailto:joseribeiro_15@hotmail.com" className="hover:text-accent-orange transition-colors">joseribeiro_15@hotmail.com</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-outline-variant mt-12 pt-8 text-center text-xs text-on-surface-variant">
        &copy; 2024 JMR Construções. Todos os direitos reservados.
      </div>
    </div>
  </footer>
);

// --- Pages ---

const Home = () => (
  <div className="flex flex-col min-h-screen">
    {/* Hero Section */}
    <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/pj1/3.jpeg" 
          alt="Obra JMR" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 uppercase tracking-tight leading-[0.95]">
            Construção de Excelência no <span className="text-accent-orange italic font-light">Algarve</span>
          </h1>
          <p className="text-surface-container-highest text-lg md:text-xl mb-8 leading-[1.8] max-w-lg">
            Materializamos a visão do seu imóvel ideal. Do rigor estrutural aos acabamentos de luxo, gerimos cada detalhe para que não tenha de se preocupar com nada.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="https://wa.me/351926117186" target="_blank" rel="noopener noreferrer" className="bg-accent-orange text-white px-8 py-4 font-display font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-xl">
              Solicitar Avaliação Técnica
            </a>
            <Link to="/servicos" className="border-2 border-white text-white px-8 py-4 font-display font-bold uppercase tracking-widest hover:bg-white hover:text-black active:scale-95 transition-all shadow-xl">
              Ver Serviços
            </Link>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Featured Transformation */}
    <section className="py-24 bg-primary-construction">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4"
        >
          <div>
            <span className="font-sans font-bold text-accent-orange uppercase tracking-[0.3em] text-xs mb-2 block">Transformação em Destaque</span>
            <h2 className="font-display text-4xl font-bold text-white">Da Ruína à Residência de Luxo</h2>
          </div>
          <Link to="/portfolio" className="flex items-center gap-2 font-display font-bold text-accent-orange uppercase tracking-widest hover:translate-x-2 transition-transform">
            Ver Projectos <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="relative group overflow-hidden rounded-sm">
            <img 
              src="/assets/pj1/4.jpeg" 
              alt="Antes" 
              className="w-full aspect-[4/3] object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-700" 
            />
            <div className="absolute top-4 left-4 bg-primary-construction text-white px-4 py-1 font-display font-bold uppercase text-xs tracking-widest">Antes</div>
          </div>
          <div className="relative group overflow-hidden rounded-sm">
            <img 
              src="/assets/pj1/5.jpeg" 
              alt="Depois" 
              className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-all duration-700" 
            />
            <div className="absolute top-4 left-4 bg-accent-orange text-white px-4 py-1 font-display font-bold uppercase text-xs tracking-widest">Depois</div>
          </div>
        </div>
      </div>
    </section>

    {/* About Section */}
    <section className="py-24 bg-surface-container-lowest overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-accent-orange/10 rounded-full blur-3xl" />
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="relative z-10 border-[16px] border-white shadow-2xl rounded-sm overflow-hidden"
            >
              <img 
                src="/assets/pj7/1.jpeg" 
                alt="Progresso Obra" 
              />
            </motion.div>
          </div>
          <div>
            <span className="font-sans font-bold text-accent-orange uppercase tracking-[0.3em] text-xs mb-4 block">Sobre a JMR Construções</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-construction mb-6 leading-tight">Não Construímos Apenas Casas.<br/>Construímos Confiança.</h2>
            <p className="text-on-surface-variant text-lg leading-[1.8] mb-8">
              A JMR Construções é uma empresa sediada em Vila Real de Santo António, especializada em construção civil, remodelações e acabamentos de luxo. Com anos de experiência no Algarve, o nosso compromisso transcende o tijolo e argamassa: entregamos rigor estrutural, cumprimento absoluto de prazos e uma experiência premium sem sobressaltos.
            </p>
            <div className="space-y-4 mb-10">
              {[
                'Avaliação técnica e orçamento detalhado',
                'Acompanhamento dedicado via WhatsApp',
                'Mão de obra especializada e certificada',
                'Seleção rigorosa de materiais premium',
                'Cumprimento rigoroso de prazos e orçamentos',
                'Intervenção em toda a região do Algarve'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-orange" />
                  <span className="font-display font-semibold text-primary-construction uppercase text-xs tracking-wider">{item}</span>
                </div>
              ))}
            </div>
            <Link to="/servicos" className="bg-primary-construction text-white px-10 py-4 font-display font-bold uppercase tracking-widest hover:bg-accent-orange transition-all active:scale-95">
              Saber Mais
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Stats Block */}
    <section className="bg-primary-construction py-16 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { label: 'Obras Concluídas', value: '250+' },
          { label: 'Anos de Excelência', value: '25' },
          { label: 'Prémios de Design', value: '15' },
          { label: 'Compromisso', value: '100%' },
        ].map((stat, i) => (
          <div key={i} className="text-center group">
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="text-4xl md:text-5xl font-display font-bold text-accent-orange mb-2 group-hover:scale-110 transition-transform"
            >
              {stat.value}
            </motion.div>
            <div className="text-[10px] md:text-xs font-sans font-bold uppercase tracking-[0.2em] text-on-primary-container">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const Portfolio = () => {
  const [filter, setFilter] = useState<'Todos' | Project['category']>('Todos');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const anchorRef = useRef<HTMLDivElement>(null);

  const filteredProjects = filter === 'Todos' ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  const categories = ['Todos', 'Remodelação', 'Estrutural', 'Acabamentos'] as const;

  const handleFilterClick = (cat: typeof filter) => {
    setFilter(cat);
    if (anchorRef.current) {
      const y = anchorRef.current.getBoundingClientRect().top + window.scrollY - 73;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="py-20 bg-surface-bright min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <header className="max-w-3xl mb-16">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-primary-construction mb-6 uppercase tracking-tight">A Nossa Assinatura</h1>
          <p className="text-lg text-on-surface-variant leading-[1.8]">
            Obras que falam por nós. Explore os projectos recentes da JMR Construções, onde o artesanato autêntico se cruza com o mais alto padrão de exigência e integridade estrutural.
          </p>
        </header>

        <div ref={anchorRef} />

        {/* Filters */}
        <div className="sticky top-[73px] z-40 bg-surface-bright/95 backdrop-blur-md py-4 mb-12 -mx-4 px-4 sm:mx-0 sm:px-0 flex overflow-x-auto gap-4 border-b border-outline-variant sm:border-none [&::-webkit-scrollbar]:hidden">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilterClick(cat)}
              className={`whitespace-nowrap flex-shrink-0 px-6 sm:px-8 py-2.5 font-display font-bold text-xs uppercase tracking-widest border-2 transition-all ${
                filter === cat 
                  ? 'bg-primary-construction border-primary-construction text-white' 
                  : 'bg-transparent border-outline-variant text-on-surface-variant hover:border-accent-orange hover:text-accent-orange'
              }`}
            >
              {cat === 'Todos' ? 'Todos os Projectos' : cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="aspect-[16/10] overflow-hidden mb-6 bg-surface-container border border-outline-variant relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-surface-bright/95 backdrop-blur px-3 py-1.5 flex items-center gap-2 rounded-sm shadow-sm z-10 pointer-events-none">
                    <Camera className="w-4 h-4 text-accent-orange" />
                    <span className="font-display font-bold text-[10px] uppercase tracking-widest text-primary-construction">Ver {project.gallery.length} Fotos</span>
                  </div>
                  <div className="absolute inset-0 bg-primary-construction/0 group-hover:bg-primary-construction/20 transition-colors duration-500" />
                </div>
                <div className="space-y-1">
                  <span className="font-sans font-bold text-accent-orange uppercase tracking-widest text-[10px]">{project.category}</span>
                  <h3 className="font-display text-xl font-bold text-primary-construction group-hover:text-accent-orange transition-colors">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-surface-container-lowest max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-sm flex flex-col relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-outline-variant sticky top-0 bg-surface-container-lowest z-10 flex justify-between items-start gap-4">
                <div>
                  <span className="font-sans font-bold text-accent-orange uppercase tracking-widest text-xs mb-2 block">{selectedProject.category}</span>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-construction">{selectedProject.title}</h2>
                  <p className="text-on-surface-variant mt-2">{selectedProject.description}</p>
                </div>
                <button 
                  className="bg-surface-container p-2 md:p-3 rounded-full text-primary-construction hover:text-accent-orange hover:bg-surface-container-high transition-all shrink-0"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Fechar"
                >
                  <X className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              </div>
              
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedProject.gallery.map((img, idx) => (
                  <img 
                    key={idx}
                    src={img} 
                    alt={`${selectedProject.title} foto ${idx + 1}`}
                    className="w-full h-auto rounded-sm border border-outline-variant"
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Construção Civil',
      icon: 'architecture',
      image: '/assets/pj3/1.jpeg',
      description: 'Serviços gerais de construção civil. Edificamos o seu projeto com qualidade e resistência.'
    },
    {
      title: 'Remodelações',
      icon: 'countertops',
      image: '/assets/pj1/2.jpeg',
      description: 'Remodelações completas de moradias e apartamentos para renovar o seu espaço.'
    },
    {
      title: 'Electricidade',
      icon: 'bolt',
      image: '/assets/pj6/1.jpeg',
      description: 'Instalações e reparações elétricas seguras e eficientes, por profissionais certificados.'
    },
    {
      title: 'Canalização',
      icon: 'plumbing',
      image: '/assets/pj7/6.jpeg',
      description: 'Soluções de canalização, desde novas instalações a reparações rápidas e eficazes.'
    },
    {
      title: 'Pladur',
      icon: 'view_agenda',
      image: '/assets/pj6/5.jpeg',
      description: 'Aplicação de divisórias em pladur, tetos falsos e revestimentos de parede.'
    },
    {
      title: 'Pinturas Gerais',
      icon: 'format_paint',
      image: '/assets/pj2/5.jpeg',
      description: 'Pinturas gerais de interior e exterior, com acabamentos perfeitos e duradouros.'
    }
  ];

  return (
    <div className="py-20 min-h-screen bg-surface-bright">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <span className="font-sans font-bold text-accent-orange uppercase tracking-[0.3em] text-xs mb-4 block">O Que Fazemos</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-primary-construction mb-6">Nossas Capacidades</h1>
          <p className="text-on-surface-variant text-lg leading-[1.8]">Soluções integradas de construção e engenharia desenhadas para durar gerações.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div 
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              key={i}
              className="group flex flex-col md:flex-row gap-8 bg-surface-container-lowest p-6 border border-outline-variant hover:border-accent-orange transition-all duration-300"
            >
              <div className="w-full md:w-1/2 aspect-square overflow-hidden bg-surface-container rounded-sm">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-center py-4">
                <div className="mb-4 text-accent-orange">
                  <div className="w-10 h-10 border-2 border-accent-orange rounded-full flex items-center justify-center font-display font-bold text-lg">{i + 1}</div>
                </div>
                <h2 className="font-display text-2xl font-bold text-primary-construction mb-4">{service.title}</h2>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{service.description}</p>
                <Link to="/contacto" className="inline-flex items-center gap-2 font-display font-bold text-xs uppercase tracking-[0.2em] text-accent-orange hover:translate-x-2 transition-transform">
                  Solicitar Projecto <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Contact = () => {
  return (
    <div className="py-20 min-h-screen bg-surface-bright">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Form */}
          <div className="lg:col-span-7 bg-surface-container-lowest p-10 border border-outline-variant shadow-sm">
            <h1 className="font-display text-5xl font-bold text-primary-construction mb-4 uppercase">Fale Connosco</h1>
            <p className="text-on-surface-variant text-lg mb-10 leading-relaxed">
              Pronto para começar o seu projeto? Fale connosco hoje mesmo — respondemos em menos de 24 horas.
            </p>

            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="font-display font-bold uppercase text-[10px] tracking-widest text-on-surface-variant">Nome Completo</label>
                  <input 
                    type="text" 
                    placeholder="O seu nome"
                    className="border-b border-outline-variant py-3 focus:border-accent-orange outline-none bg-transparent transition-colors font-sans"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-display font-bold uppercase text-[10px] tracking-widest text-on-surface-variant">Email Profissional</label>
                  <input 
                    type="email" 
                    placeholder="email@exemplo.pt"
                    className="border-b border-outline-variant py-3 focus:border-accent-orange outline-none bg-transparent transition-colors font-sans"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-display font-bold uppercase text-[10px] tracking-widest text-on-surface-variant">Tipo de Projecto</label>
                <select className="border-b border-outline-variant py-3 focus:border-accent-orange outline-none bg-transparent transition-colors font-sans">
                  <option>Residencial de Alto Padrão</option>
                  <option>Renovação Comercial</option>
                  <option>Projectos Estruturais</option>
                  <option>Outros</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-display font-bold uppercase text-[10px] tracking-widest text-on-surface-variant">Mensagem</label>
                <textarea 
                  rows={4}
                  placeholder="Descreva o âmbito do seu projecto..."
                  className="border-b border-outline-variant py-3 focus:border-accent-orange outline-none bg-transparent transition-colors font-sans resize-none"
                />
              </div>
              <button 
                type="submit"
                className="bg-accent-orange text-white px-12 py-5 font-display font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-lg"
              >
                Solicitar Avaliação Técnica
              </button>
            </form>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-primary-construction p-10 text-white rounded-sm h-full">
              <h2 className="font-display text-2xl font-bold mb-8 uppercase tracking-wider">JMR Construções</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-accent-orange shrink-0" />
                  <div>
                    <h4 className="font-display font-bold text-[10px] uppercase tracking-widest text-on-primary-container mb-2">Área de Serviço</h4>
                    <p className="font-sans">Vila Nova de Cacela, 8900-027 · Vila Real de Santo António · Algarve, Portugal</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-accent-orange shrink-0" />
                  <div>
                    <h4 className="font-display font-bold text-[10px] uppercase tracking-widest text-on-primary-container mb-2">WhatsApp / Telefone</h4>
                    <a href="https://wa.me/351926117186" className="font-sans hover:text-accent-orange transition-colors">+351 926 117 186</a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-accent-orange shrink-0" />
                  <div>
                    <h4 className="font-display font-bold text-[10px] uppercase tracking-widest text-on-primary-container mb-2">Email</h4>
                    <a href="mailto:joseribeiro_15@hotmail.com" className="font-sans hover:text-accent-orange transition-colors">joseribeiro_15@hotmail.com</a>
                  </div>
                </div>
              </div>
              <div className="mt-12 pt-8 border-t border-white/10 flex gap-4">
                <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-accent-orange hover:border-accent-orange transition-colors rounded-sm"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-accent-orange hover:border-accent-orange transition-colors rounded-sm"><Facebook className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- App Root ---

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans selection:bg-accent-orange selection:text-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/servicos" element={<Services />} />
            <Route path="/contacto" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        
        {/* Scroll to Top on Page Change */}
        <ScrollToTop />
      </div>
    </Router>
  );
}

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
