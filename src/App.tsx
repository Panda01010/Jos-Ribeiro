/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, CheckCircle2, Phone, Mail, MapPin, Globe, Share2, Instagram, Facebook } from 'lucide-react';
import { useState, useEffect } from 'react';

// --- Types & Data ---

interface Project {
  id: string;
  title: string;
  category: 'Remodelação' | 'Estrutural' | 'Acabamentos';
  image: string;
  description: string;
}

const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Remodelação de Interiores em Lisboa',
    category: 'Remodelação',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0uhP9nrdKYbTC7kocJhvVstmCUWllJYSvC0CaUGdqr3Q9K5Y6BORL2EP9WJYz3FXB7dhL2s2OrENv_NhhhjV-6GP97Fab6-Umv1uYaK8539cqNIJcn4Hz9a0tybw5SZwDaFO-EKfWZziEWwDtcd1O7iZ8cineZA01_lcc1a7mkW-3rxeh2Mk6pZGQCOgpS-iwixG7kaDT2PrsYxXEciSACua_zQtfHhPa2UjsaQls8Lz3e-90lyYXYkIKX-9oe-qTaqoZhWJmtn2GBk',
    description: 'Renovação completa de apartamento histórico mantendo o charme original com comodidades modernas.'
  },
  {
    id: '2',
    title: 'Mestria Estrutural',
    category: 'Estrutural',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0ug-CoN8WRzZQ7dwiDOC5X69s38W8YvHlnCXFe4-3_huHaQ45h3ALrz8Tkrt-o60nDMK4Js_qQ2X4TxtUQWnbCX44UfXhd57EeUX_MWb0xjCM_tL-zEfwgVfYkZ_5wX3rnphZb_EKbs64hzBNgf7k9r-hDOqnk_mwPo91DLzAI3jy9K0I4YH89TugUs8l-dr1i6xnJZA93kshaha9UrpcQ8Zx29ZPmU_ZPw2fL01U_R0IXMXHNY0hnQRdA5E1Hx3xcEn7wrkWCJxIbM',
    description: 'Reforço de fundações e pilares estruturais para garantir a longevidade da construção.'
  },
  {
    id: '3',
    title: 'Pavimentos e Revestimentos Modernos',
    category: 'Acabamentos',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0ujEytWuOPWDTOk9iZWt38_bYZGBdpB53k6KE5q1_yvJgqXliZAfywVyMa7KtDX9hQwqWpUAGZMNQ0jPl7Ooh5Dpy9bfjGmCTjdfRmywNbBHwDau3K-FcoWOIPc_KbmM5N5uBRkf1sgoYofUcT4zFSkMYXNz0uqnLEgm2rA5SrK3nw7386GfA7OF0Yf46iNapYvIPZvtHnVFosyrdJf_ibnZPMaiRGFTjN7BFsnGOw3HLX40OdavCy8CJi9XzZWA7BcZKc_Yx-dtGTQ',
    description: 'Aplicação de materiais de alta gama com acabamento milimétrico.'
  },
  {
    id: '4',
    title: 'Acabamentos Exteriores Personalizados',
    category: 'Remodelação',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0uhBGpidYAfkhkmaBBmI2srSJV1YsnDoVD5TEMmHBLOSfwn-Wpi60yxvCPVu4B7YE6q5yd6IQYlAfc9wvskSWnT84M8AdWqvU6Sn-ei4MNWsU7FBBWmatp6u3hi-WbR06d2z7b-DNURpZ3Hcvh2feTfy0aTBRIUSLx0ey8aiTdA9wER0_xnBtIgG_mR_rXBwLjP3b2_-mlmB6KdFgjMxzee59grwVDeEV0qd7i4H54drXK_2iLWfMWp5MavVC9Zjx1ghtnZGZRPWSg',
    description: 'Revitalização de fachadas com isolamento térmico e estética contemporânea.'
  },
  {
    id: '5',
    title: 'Sistemas de Paredes Premium',
    category: 'Estrutural',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0ujvxbuHi4i3xoNON_HwUXVtC8vmZhQVSm7Hbcgjmw5i75HwfYZO8cG7CkwxHYpN3B8jsk02EGkCewhAA7JnvIbzW5Ip-koaxwSIgF3alFLwFO3MiPnCvCBZn8bZvEhZXObhuZ8wgcDJndj7iWON4zZ-6R9-Y9W_-0BIRPv1p0lrd-rmK2ZwuvLVWL7AjL02n5PbI1WK97Hm3tDYY-xsnJTrvNpNampzSEq2rAGV4xRSINe2yy89u3-oi7ZMaKEdp4KDLbXA6SxEpAU',
    description: 'Implementação de divisórias com alto isolamento acústico e resistência.'
  },
  {
    id: '6',
    title: 'Soluções de Construção Integradas',
    category: 'Acabamentos',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0uigBskcwoRaVCro9PCLHcRL11yWuwWeY7zb4LW8LsSDcxMnPCklL6sWqolYN1VCDPE_XFX93PmWbaqTVo9znxXXP3IqIRyO2SiaoDtl3p-gOzwR2yVNDOOVgoOHhnG1Bj-JJ5rqtyCAfiX-Re243Z28XboqMZNFCXvM_ct6B8HGx8WF0D3po-K9YbPS4Hisxr70iJgM-qTJUFJgSN7mRSEBU6dDqCnpKo93Lx6VTE3RJNrGgNZInJFos7a8P7Y-Rwrg5AfXBZFGXcA',
    description: 'Gestão integral da obra desde a fundação até aos últimos detalhes.'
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
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-primary-construction p-1.5 rounded-sm group-hover:bg-accent-orange transition-colors duration-300">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div className="font-display text-xl font-bold tracking-tight text-primary-construction">
            JMR CONSTRUÇÕES
          </div>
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
            Pedir Orçamento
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
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-6 h-6 text-primary-construction" />
            <div className="font-display text-lg font-bold text-primary-construction">JMR CONSTRUÇÕES</div>
          </div>
          <p className="text-on-surface-variant max-w-sm mb-6 leading-relaxed">
            © 2024 JMR Construções. Serviços de construção profissionais focados na qualidade, integridade e detalhe artesanal. Qualidade que se vê, confiança que se constrói.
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
              <span>Rua da Engenharia, 101, 8000-000 Faro, Portugal</span>
            </li>
            <li className="flex items-center gap-3 text-on-surface-variant text-sm">
              <Phone className="w-5 h-5 text-accent-orange shrink-0" />
              <span>+351 289 123 456</span>
            </li>
            <li className="flex items-center gap-3 text-on-surface-variant text-sm">
              <Mail className="w-5 h-5 text-accent-orange shrink-0" />
              <span>geral@jmrconstrucoes.pt</span>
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
          src="https://lh3.googleusercontent.com/aida/ADBb0ugYa2Fzzx-jE6nZhHcPYE9KpvYm7tIaOSyya6zfd7LmhHIjz8ZGePT36RuTiOG0oCcMOc3nVDvqjtESMVSN5XMiBnwW6HJ9olbNgwTTqE7ULLdHEw9D9A3NJxI_Pywmwkcr3upqQTJd9LesAdH1NpgwuDCK7zehbwCY5pYcbygZxEwPJ6ZpzcLTHEymjrinmywyKy0n1WA_AC9GrK0KqXXCEnZJ551eNDqqhMq9T_3G0JlJBoaVIQmgoZFuT7NMhHjSVNeVph9X4mk" 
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
            Engenharia de Precisão, <br/>
            <span className="text-accent-orange italic font-light">Artesanato</span> Português.
          </h1>
          <p className="text-surface-container-highest text-lg mb-8 leading-relaxed max-w-lg">
            Construindo o futuro da habitação de luxo com atenção meticulosa aos detalhes e integridade estrutural tradicional.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/contacto" className="bg-accent-orange text-white px-8 py-4 font-display font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all">
              Orçamento Grátis
            </Link>
            <Link to="/portfolio" className="border-2 border-white text-white px-8 py-4 font-display font-bold uppercase tracking-widest hover:bg-white hover:text-black active:scale-95 transition-all">
              O Nosso Trabalho
            </Link>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Featured Transformation */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <span className="font-sans font-bold text-accent-orange uppercase tracking-[0.3em] text-xs mb-2 block">Transformação em Destaque</span>
            <h2 className="font-display text-4xl font-bold text-primary-construction">Da Ruína à Residência de Luxo</h2>
          </div>
          <Link to="/portfolio" className="flex items-center gap-2 font-display font-bold text-accent-orange uppercase tracking-widest hover:translate-x-2 transition-transform">
            Ver Projectos <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="relative group overflow-hidden rounded-sm">
            <img 
              src="https://lh3.googleusercontent.com/aida/ADBb0uioOhO6sDkIYSXZpK4gjJ7BQMtKFqKflie_8BR5MpieyRTnZrgRzz3DVmncc56kciOScT_fchCr6Suc1bLwBtw6fhDRbL2KlsZ1Un8ul4swMyQkbpDUbG2VJCCh-20X68I-2WRgyuBmNnxSFCrSH4YViKMyut67uYTI0QZTrv7Pt5ZGiv4lRtGzBN27GPHT4USD1fxOfdyzIrhtgelGxNlLLNfTVy5HY52CCPtE9cZudVlJ16D5GUsMbpRCEnKf2raLCz4Jtn9IRgM" 
              alt="Antes" 
              className="w-full aspect-[4/3] object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-700" 
            />
            <div className="absolute top-4 left-4 bg-primary-construction text-white px-4 py-1 font-display font-bold uppercase text-xs tracking-widest">Antes</div>
          </div>
          <div className="relative group overflow-hidden rounded-sm">
            <img 
              src="https://lh3.googleusercontent.com/aida/ADBb0uj_38OlM8HuQCnJ6IVZI3MxsmaE2w5pTpXb2NGDyYukx1Qrg9BBLiyfyX-4oBlXMB9uo8eTLf7lHT7Z6qtzy9g1D4ZPW7hh5sy0sQ81F49Z2TvtB6kYWEco-RHOEvjrUhXnqChlm7LnJIk4WBnL99biYYXbYA6Arxs5-45AcQ3ZhkKAGcen4zeIEVt6j7WLtIw-sW76M-6O-1S2MKM29t_u1AIFB95fsbxu_FESwUNTWSqWtuPWRY96M5BJ6yEVl2laD-yHPYvg0N8" 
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
                src="https://lh3.googleusercontent.com/aida/ADBb0uhiy6YgmOsmjJEuHaaEemI9YgWBTJu-vEvI1OD9TLdcy96Y3Wg7Yp9TXn86ttQ_cWQLVtpABljHP2ofJ0AeajD98PZkY9Q3qV92w82ERuLRjxGoTFnxg_PRhnVX_BRDD6O1YWO4JYZNLKMhhlpu_tgLprim0iZkfGC322biNuibC4X9dxHwCt_fbKG-367XxIj8rHj-mw3yA4JlrCUZZhCLN3pc0t8bSQC9TthVYxAioUxNodx31lJ4Am3sZR8ARf2PrzNN7HUiKPI" 
                alt="Progresso Obra" 
              />
            </motion.div>
          </div>
          <div>
            <span className="font-sans font-bold text-accent-orange uppercase tracking-[0.3em] text-xs mb-4 block">Sobre a JMR Construções</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-construction mb-6 leading-tight">Excelência em Engenharia desde 1998</h2>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
              Acreditamos que grandes edifícios nascem da fusão de princípios rigorosos de engenharia e da alma do artesanato português. A nossa equipa multidisciplinar trabalha em uníssono para garantir que cada junta, viga e acabamento cumpre os nossos padrões exigentes.
            </p>
            <div className="space-y-4 mb-10">
              {[
                'Padrões de Engenharia Certificados',
                'Rede de Artesãos Locais Especializados',
                'Gestão Transparente com Relatórios Semanais',
                'Garantia de Qualidade em todos os Materiais'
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
  const filteredProjects = filter === 'Todos' ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  const categories = ['Todos', 'Remodelação', 'Estrutural', 'Acabamentos'] as const;

  return (
    <div className="py-20 bg-surface-bright min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <header className="max-w-3xl mb-16">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-primary-construction mb-6 uppercase tracking-tight">Nosso Portfólio</h1>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            Artesanato autêntico e precisão técnica. Explore os projectos recentes da JMR Construções, onde aliamos padrões de construção modernos a um profundo respeito pela integridade estrutural.
          </p>
        </header>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-2.5 font-display font-bold text-xs uppercase tracking-widest border-2 transition-all ${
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
              >
                <div className="aspect-[16/10] overflow-hidden mb-6 bg-surface-container border border-outline-variant relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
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
    </div>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Construção de Raiz',
      icon: 'architecture',
      image: 'https://lh3.googleusercontent.com/aida/ADBb0uiS8cYZpsUM4J5pcMIN45X9CGJoB-QaMZnnuIHPFnnG-w2hOe7VqVLMrV2lHbQI7WMoaJplgJ0ERk2D3XCgTt7fA_lW62ZEhAy2y4K_9TJio5SSxL4eZeE6StsFRYdnDgaDYUiG0UW5y2mznp0MfWyNetPAtjNKgo_R7vfq8H_x1l7Dw2YpiCUiGiYpAgV5IFnTBYYuEYOXQZUiYmE-2MQR5wyFuL4XPbW6BqkVFxhsv_ZzNXeno3Ia_iFNorZnVlpA8b8idmfA2BI',
      description: 'Projectamos e edificamos moradias exclusivas, focadas na durabilidade e na estética moderna. Do alicerce ao telhado, qualidade absoluta.'
    },
    {
      title: 'Interiores e Cozinhas',
      icon: 'countertops',
      image: 'https://lh3.googleusercontent.com/aida/ADBb0ujRYVZlt1xYqJvLgkC7oK96gFDI1qtRrZ_9Vug0cESqed0NRWqXBGwy0W39IdikPHrxWrVryx_F-ZcltRnsB9lVH6qGhp9AKtgqb29YoPaeC3rkseSSAWrOeDhGXBNrsyMT7Aw3DvshK8rVKKNSxOJRc_dlji8oezCm9RcQw8nX71BH_ChrJ5vZSIJpCasQb-3nnX_Xq4AH0c6cLl_dyrrZGOlKw_8wjOb5se_bLloRuYv2rNH0C8tREUsepJ1bfp_18W8k3cA4RLU',
      description: 'Especialistas em renovações de luxo. Criamos espaços funcionais e acolhedores com materiais nobres e design inteligente.'
    },
    {
      title: 'Espaços Exteriores',
      icon: 'deck',
      image: 'https://lh3.googleusercontent.com/aida/ADBb0uiwiGnPWY9fVup_wWz1vK5TS2CnHB3xsyHicrRG0QswrXgjU9G2xVY0QRryTLohKjsLWv2V6sEKCeg134Y3yhqMzYDoHN1kHAwFSgNcl-B86b6wzJRIecLMtd59t6qrSnE1-N5H283Kpi9cVDRpBYT4cqyF54QsTWgpdqcZzLg1q3DYhS0to97YA_mt9VaUi-ZNopI2Z0f3Z6UfkMvw-MO1ZCX7m1iUsLLx4aaW0CIkLSM00WAkNyj3KYmyyQMbZ06_m5sHWGR6xB0',
      description: 'Zonas de lazer únicas, desde barbecue personalizados a pavimentos resistentes e acabamentos de fachada premium.'
    },
    {
      title: 'Renovação Integral',
      icon: 'home_repair_service',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCS9PNHnpZy3ERSER8JrBgfiea_S4PqY-GFQhnsSV4fFcxbV251B670aYB10m_k4pCPj-Gnq16Dx-MnQ1VVEX8Y5oRRQa8mBg8vLmlg-uERmofv-mz6-yo0hND2wXTgFwLK1bUJekQTHgZD1xd515CEuHHR8ETQer9jUUae_mVkOZo_6GkZ83BrsDJLNlVOfyzqMsBE4p8K2i-MHZMgqYih6Jrrrkhj1b54pWQ57UtRz2wRXjuB0xzEY8zPEnpIcR8mLUdyErhvzKVS',
      description: 'Reabilitamos imóveis antigos preservando a traça original com sistemas modernos de eficiência energética.'
    }
  ];

  return (
    <div className="py-20 min-h-screen bg-surface-bright">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <span className="font-sans font-bold text-accent-orange uppercase tracking-[0.3em] text-xs mb-4 block">O Que Fazemos</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-primary-construction mb-6">Nossas Capacidades</h1>
          <p className="text-on-surface-variant text-lg">Soluções integradas de construção e engenharia desenhadas para durar gerações.</p>
        </div>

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
                  {/* Using standard check for icon as placeholder for custom symbols */}
                  <Globe className="w-10 h-10" />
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
            <h1 className="font-display text-5xl font-bold text-primary-construction mb-4 uppercase">Construa o Seu Sonho</h1>
            <p className="text-on-surface-variant text-lg mb-10 leading-relaxed">
              Conte-nos sobre o seu próximo projecto. A nossa equipa de engenharia analisará os seus requisitos e fornecerá uma avaliação técnica inicial.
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
                Enviar Consulta Técnica
              </button>
            </form>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-primary-construction p-10 text-white rounded-sm h-full">
              <h2 className="font-display text-2xl font-bold mb-8 uppercase tracking-wider">Sede em Lisboa</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-accent-orange shrink-0" />
                  <div>
                    <h4 className="font-display font-bold text-[10px] uppercase tracking-widest text-on-primary-container mb-2">Morada</h4>
                    <p className="font-sans">Avenida da Liberdade 110, 4º Esq, 1250-146 Lisboa, Portugal</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-accent-orange shrink-0" />
                  <div>
                    <h4 className="font-display font-bold text-[10px] uppercase tracking-widest text-on-primary-container mb-2">Telefone</h4>
                    <p className="font-sans">+351 213 456 789</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-accent-orange shrink-0" />
                  <div>
                    <h4 className="font-display font-bold text-[10px] uppercase tracking-widest text-on-primary-container mb-2">Email</h4>
                    <p className="font-sans">geral@jmrconstrucoes.pt</p>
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
