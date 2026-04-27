import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  Database, 
  Cpu, 
  BarChart3, 
  CheckCircle2, 
  AlertTriangle,
  Activity,
  Layers,
  Zap,
  Shield,
  FileText,
  Download,
  Play,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import AnimatedBackground from './AnimatedBackground.jsx';
import { 
  AdvancedAnimatedCard, 
  StaggerContainer, 
  ParallaxCard, 
  MorphingGradient,
  AnimatedBorder,
  ParticleHover,
  advancedAnimations 
} from './AdvancedAnimations.jsx';
import { 
  HolographicText, 
  GlassmorphismCard, 
  AnimatedGradientBorder, 
  RippleButton, 
  MagneticButton,
  Parallax3DCard 
} from './HyperModernEffects.jsx';
import { ProcessFlowModern, FooterModern } from './ModernSections.jsx';

export default function LandingPage({ onStartAnalysis }) {
  const [activeDemo, setActiveDemo] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProcessingStep((prev) => (prev + 1) % 6);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-bg text-text overflow-x-hidden relative">
      {/* Анимированный фон */}
      <AnimatedBackground />
      
      {/* Контент */}
      <div className="relative" style={{ zIndex: 10 }}>
        <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} onStartAnalysis={onStartAnalysis} />
        <HeroSection opacity={opacity} onStartAnalysis={onStartAnalysis} />
        <ProcessFlowModern processingStep={processingStep} />
        <FooterModern />
      </div>
    </div>
  );
}

// Header Component с улучшенными эффектами
function Header({ isMenuOpen, setIsMenuOpen, onStartAnalysis }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.6, 0.05, 0.01, 0.9] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-strong border-b border-line' : 'bg-transparent'
      }`}
    >
      {/* Анимированная рамка сверху */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{
          background: 'linear-gradient(90deg, transparent, #fff7e6, transparent)',
        }}
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div 
          className="flex items-center gap-3 relative"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Parallax3DCard>
            <motion.div 
              className="w-10 h-10 rounded-lg flex items-center justify-center relative overflow-hidden"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <img src="/assets/gerb.png" alt="Герб" className="w-8 h-8 object-contain" />
            </motion.div>
          </Parallax3DCard>
          <HolographicText className="text-xl font-semibold">
            HARA Exposure
          </HolographicText>
        </motion.div>

        <nav className="hidden md:flex items-center gap-8">
          {['Процесс', 'Демо', 'Аналитика', 'Архитектура'].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-text-soft hover:text-accent transition-colors relative group"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              whileHover={{ y: -2 }}
            >
              {item}
              <motion.span 
                className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent to-warning"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <MagneticButton className="hidden md:block">
            <RippleButton
              onClick={onStartAnalysis}
              className="px-6 py-2.5 rounded-lg bg-accent text-accent-ink font-medium"
            >
              <span>Начать расчёт</span>
            </RippleButton>
          </MagneticButton>
          
          <button
            className="md:hidden text-accent"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-strong border-t border-line"
          >
            <nav className="flex flex-col gap-4 p-6">
              {['Процесс', 'Демо', 'Аналитика', 'Архитектура'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-text-soft hover:text-accent transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button 
                onClick={onStartAnalysis}
                className="mt-4 px-6 py-2.5 rounded-lg bg-accent text-accent-ink font-medium"
              >
                Начать расчёт
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

// Hero Section с 3D эффектами
function HeroSection({ opacity, onStartAnalysis }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Левая часть */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex items-center gap-4 mb-6"
          >
            <AnimatedGradientBorder className="inline-block">
              <div className="px-4 py-2 rounded-full glass relative overflow-hidden">
                <span className="text-sm text-text-soft relative z-10">
                  ISO 26262 HARA Analysis
                </span>
              </div>
            </AnimatedGradientBorder>
            
            <img src="/assets/institute.png" alt="Институт" className="h-8 object-contain opacity-80 hover:opacity-100 transition-opacity" />
          </motion.div>

          <motion.h1 
            className="text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Автоматизированный расчёт{' '}
            <HolographicText className="text-5xl lg:text-6xl font-bold">
              Exposure-параметра
            </HolographicText>
          </motion.h1>

          <motion.p 
            className="text-xl text-text-soft mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            Структурированная обработка данных для определения параметра E в HARA-анализе. 
            Трассируемый результат с визуализацией процесса и обоснованием расчёта.
          </motion.p>

          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <MagneticButton>
              <RippleButton
                onClick={onStartAnalysis}
                className="px-8 py-4 rounded-lg bg-accent text-accent-ink font-semibold flex items-center gap-2 group"
              >
                <span>Запустить анализ</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </RippleButton>
            </MagneticButton>

            <AnimatedGradientBorder>
              <MagneticButton>
                <button className="px-8 py-4 rounded-lg font-semibold flex items-center gap-2 bg-bg">
                  <Play className="w-5 h-5" />
                  Посмотреть демо
                </button>
              </MagneticButton>
            </AnimatedGradientBorder>
          </motion.div>

          <motion.div 
            className="mt-12 grid grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            {[
              { label: 'Стандарт', value: 'ISO 26262' },
              { label: 'Параметр', value: 'E' },
              { label: 'Анализ', value: 'HARA' },
            ].map((stat, i) => (
              <Parallax3DCard key={stat.label}>
                <GlassmorphismCard 
                  intensity="medium"
                  className="text-center p-4"
                >
                  <div className="text-lg font-bold text-accent mb-1">{stat.value}</div>
                  <div className="text-sm text-text-soft">{stat.label}</div>
                </GlassmorphismCard>
              </Parallax3DCard>
            ))}
          </motion.div>
        </div>

        {/* Правая часть - 3D визуализация */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <HeroVisualization3D />
        </motion.div>
      </div>
    </section>
  );
}

// 3D Hero Visualization
function HeroVisualization3D() {
  return (
    <div className="relative">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 bg-gradient-to-r from-accent/5 via-warning/5 to-accent/5 rounded-full blur-3xl"
      />

      <div className="relative grid grid-cols-2 gap-4">
        {[
          { title: 'Входные данные', icon: Database, color: 'from-accent/20 to-warning/20' },
          { title: 'Обработка', icon: Cpu, color: 'from-warning/20 to-success/20' },
          { title: 'Анализ', icon: Activity, color: 'from-success/20 to-accent/20' },
          { title: 'Результат', icon: BarChart3, color: 'from-accent/20 to-success/20' },
        ].map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <Parallax3DCard>
              <GlassmorphismCard
                intensity="strong"
                className={`p-6 bg-gradient-to-br ${card.color} cursor-pointer`}
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <card.icon className="w-8 h-8 text-accent mb-3" />
                </motion.div>
                
                <h3 className="text-sm font-semibold">{card.title}</h3>
              </GlassmorphismCard>
            </Parallax3DCard>
          </motion.div>
        ))}
      </div>

      {/* Анимированные соединительные линии */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
        <motion.path
          d="M 50% 25% Q 75% 50% 50% 75%"
          stroke="url(#gradient)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="10 5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff7e6" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#e7c67b" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8fd19b" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

// Остальные компоненты остаются без изменений, но я добавлю их с улучшениями...
// (Продолжение в следующем файле из-за ограничения размера)
