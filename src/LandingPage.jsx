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
    <div className="min-h-screen bg-bg text-text overflow-x-hidden">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} onStartAnalysis={onStartAnalysis} />
      <HeroSection opacity={opacity} onStartAnalysis={onStartAnalysis} />
      <ProcessFlow processingStep={processingStep} />
      <InteractiveDemo activeDemo={activeDemo} setActiveDemo={setActiveDemo} />
      <VisualizationSection />
      <BenefitsSection />
      <ArchitectureSection />
      <UseCasesSection />
      <InterfaceShowcase />
      <Footer />
    </div>
  );
}

// Header Component
function Header({ isMenuOpen, setIsMenuOpen, onStartAnalysis }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-strong border-b border-line' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div 
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent/20 to-warning/20 border border-line-strong flex items-center justify-center">
            <Shield className="w-5 h-5 text-accent" />
          </div>
          <span className="text-xl font-semibold">HARA Exposure</span>
        </motion.div>

        <nav className="hidden md:flex items-center gap-8">
          {['Процесс', 'Демо', 'Аналитика', 'Архитектура'].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-text-soft hover:text-accent transition-colors relative group"
              whileHover={{ y: -2 }}
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartAnalysis}
            className="hidden md:block px-6 py-2.5 rounded-lg bg-accent text-accent-ink font-medium hover:shadow-lg hover:shadow-accent/20 transition-all"
          >
            Начать расчёт
          </motion.button>
          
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
              <button className="mt-4 px-6 py-2.5 rounded-lg bg-accent text-accent-ink font-medium">
                Начать расчёт
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

// Hero Section
function HeroSection({ opacity, onStartAnalysis }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <motion.div 
        style={{ opacity }}
        className="absolute inset-0 gradient-glow"
      />
      
      <div className="absolute inset-0 opacity-30">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-20 bg-gradient-to-b from-transparent via-line-strong to-transparent"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full glass border border-line-strong mb-6"
          >
            <span className="text-sm text-text-soft">ISO 26262 HARA Analysis</span>
          </motion.div>

          <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Автоматизированный расчёт{' '}
            <span className="text-gradient">Exposure-параметра</span>
          </h1>

          <p className="text-xl text-text-soft mb-8 leading-relaxed">
            Структурированная обработка данных для определения параметра E в HARA-анализе. 
            Трассируемый результат с визуализацией процесса и обоснованием расчёта.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 247, 230, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onStartAnalysis}
              className="px-8 py-4 rounded-lg bg-accent text-accent-ink font-semibold flex items-center gap-2 group"
            >
              Запустить анализ
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-lg glass border border-line-strong font-semibold flex items-center gap-2 hover:border-accent/50 transition-colors"
            >
              <Play className="w-5 h-5" />
              Посмотреть демо
            </motion.button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { label: 'Стандарт', value: 'ISO 26262' },
              { label: 'Параметр', value: 'E' },
              { label: 'Анализ', value: 'HARA' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-2xl font-bold text-accent mb-1">{stat.value}</div>
                <div className="text-sm text-text-soft">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <HeroVisualization />
        </motion.div>
      </div>
    </section>
  );
}

// Hero Visualization Component
function HeroVisualization() {
  return (
    <div className="relative">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 bg-gradient-to-r from-accent/5 via-warning/5 to-accent/5 rounded-full blur-3xl"
      />

      <div className="relative grid grid-cols-2 gap-4">
        {[
          { title: 'Входные данные', icon: Database, color: 'from-accent/20 to-warning/20', delay: 0 },
          { title: 'Обработка', icon: Cpu, color: 'from-warning/20 to-success/20', delay: 0.1 },
          { title: 'Анализ', icon: Activity, color: 'from-success/20 to-accent/20', delay: 0.2 },
          { title: 'Результат', icon: BarChart3, color: 'from-accent/20 to-success/20', delay: 0.3 },
        ].map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: card.delay, duration: 0.5 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className={`glass border border-line-strong rounded-xl p-6 bg-gradient-to-br ${card.color} relative overflow-hidden group cursor-pointer`}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity"
            />
            
            <card.icon className="w-8 h-8 text-accent mb-3 relative z-10" />
            <h3 className="text-sm font-semibold relative z-10">{card.title}</h3>
            
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
              className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/10 rounded-full blur-xl"
            />
          </motion.div>
        ))}
      </div>

      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
        <motion.path
          d="M 50% 25% Q 75% 50% 50% 75%"
          stroke="rgba(255, 247, 230, 0.2)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="10 5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
      </svg>
    </div>
  );
}

// Process Flow Section
function ProcessFlow({ processingStep }) {
  const steps = [
    { title: 'Входные данные', icon: Database, desc: 'Загрузка параметров сценария' },
    { title: 'Нормализация', icon: Layers, desc: 'Валидация и структурирование' },
    { title: 'Алгоритм', icon: Cpu, desc: 'Расчёт по ISO 26262' },
    { title: 'AI-оценка', icon: Zap, desc: 'Уточнение параметров' },
    { title: 'Проверка', icon: Shield, desc: 'Контроль корректности' },
    { title: 'Результат', icon: CheckCircle2, desc: 'Финальное значение E' },
  ];

  return (
    <section id="процесс" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg-soft to-bg opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Визуализация <span className="text-gradient">процесса</span>
          </h2>
          <p className="text-xl text-text-soft max-w-2xl mx-auto">
            Прозрачный поток обработки данных от входа до результата
          </p>
        </motion.div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`glass border rounded-xl p-6 relative overflow-hidden cursor-pointer transition-all ${
                  processingStep === i ? 'border-accent shadow-lg shadow-accent/20' : 'border-line-strong'
                }`}
              >
                <motion.div
                  animate={processingStep === i ? { opacity: [0.1, 0.3, 0.1] } : {}}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/20"
                />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all ${
                      processingStep === i 
                        ? 'bg-accent text-accent-ink' 
                        : 'bg-panel-2 text-accent'
                    }`}>
                      <step.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">{step.title}</h3>
                      <p className="text-sm text-text-soft">{step.desc}</p>
                    </div>
                  </div>

                  {processingStep === i && (
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 2 }}
                      className="h-1 bg-gradient-to-r from-accent to-warning rounded-full"
                    />
                  )}
                </div>

                {i < steps.length - 1 && (
                  <motion.div
                    className="hidden lg:block absolute -right-3 top-1/2 transform -translate-y-1/2 z-20"
                    animate={processingStep === i ? { x: [0, 5, 0] } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <ChevronRight className="w-6 h-6 text-accent" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          <svg className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block">
            {steps.slice(0, -1).map((_, i) => (
              <motion.line
                key={i}
                x1={`${(i % 3) * 33.33 + 16.66}%`}
                y1={`${Math.floor(i / 3) * 50 + 25}%`}
                x2={`${((i + 1) % 3) * 33.33 + 16.66}%`}
                y2={`${Math.floor((i + 1) / 3) * 50 + 25}%`}
                stroke="rgba(255, 247, 230, 0.2)"
                strokeWidth="2"
                strokeDasharray="5 5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: processingStep > i ? 1 : 0 }}
                transition={{ duration: 0.5 }}
              />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

// Interactive Demo Section
function InteractiveDemo({ activeDemo, setActiveDemo }) {
  const demos = [
    {
      name: 'Городская среда',
      input: { scenario: 'Urban', speed: '50 km/h', duration: '2h/day', probability: 'Medium' },
      processing: { validation: 'OK', normalization: 'Complete', calculation: 'E4' },
      result: { exposure: 'E4', confidence: '98%', status: 'success' },
    },
    {
      name: 'Автомагистраль',
      input: { scenario: 'Highway', speed: '120 km/h', duration: '1h/day', probability: 'High' },
      processing: { validation: 'OK', normalization: 'Complete', calculation: 'E3' },
      result: { exposure: 'E3', confidence: '96%', status: 'warning' },
    },
    {
      name: 'Парковка',
      input: { scenario: 'Parking', speed: '10 km/h', duration: '0.5h/day', probability: 'Low' },
      processing: { validation: 'OK', normalization: 'Complete', calculation: 'E0' },
      result: { exposure: 'E0', confidence: '99%', status: 'success' },
    },
  ];

  const currentDemo = demos[activeDemo];

  return (
    <section id="демо" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Интерактивная <span className="text-gradient">демонстрация</span>
          </h2>
          <p className="text-xl text-text-soft max-w-2xl mx-auto">
            Посмотрите, как система обрабатывает различные сценарии
          </p>
        </motion.div>

        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {demos.map((demo, i) => (
            <motion.button
              key={demo.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveDemo(i)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeDemo === i
                  ? 'bg-accent text-accent-ink shadow-lg shadow-accent/20'
                  : 'glass border border-line-strong hover:border-accent/50'
              }`}
            >
              {demo.name}
            </motion.button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            key={`input-${activeDemo}`}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass border border-line-strong rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                <Database className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-xl font-semibold">Входные данные</h3>
            </div>

            <div className="space-y-4">
              {Object.entries(currentDemo.input).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center p-3 rounded-lg bg-panel-2">
                  <span className="text-text-soft capitalize">{key}</span>
                  <span className="font-mono text-accent">{value}</span>
                </div>
              ))}
            </div>

            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-4 text-sm text-text-soft text-center"
            >
              Загружено
            </motion.div>
          </motion.div>

          <motion.div
            key={`processing-${activeDemo}`}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass border border-line-strong rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
                <Cpu className="w-5 h-5 text-warning" />
              </div>
              <h3 className="text-xl font-semibold">Обработка</h3>
            </div>

            <div className="space-y-4">
              {Object.entries(currentDemo.processing).map(([key, value], i) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="p-3 rounded-lg bg-panel-2"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-text-soft capitalize">{key}</span>
                    <CheckCircle2 className="w-4 h-4 text-success" />
                  </div>
                  <div className="h-1 bg-panel rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
                      className="h-full bg-gradient-to-r from-warning to-success"
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="mt-4 flex justify-center"
            >
              <Activity className="w-6 h-6 text-warning" />
            </motion.div>
          </motion.div>

          <motion.div
            key={`result-${activeDemo}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass border border-line-strong rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-success" />
              </div>
              <h3 className="text-xl font-semibold">Результат</h3>
            </div>

            <div className="space-y-4">
              <div className="text-center p-8 rounded-xl bg-gradient-to-br from-accent/10 to-success/10 border border-accent/20">
                <div className="text-5xl font-bold text-accent mb-2">
                  {currentDemo.result.exposure}
                </div>
                <div className="text-sm text-text-soft">Exposure Class</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-panel-2 text-center">
                  <div className="text-2xl font-bold text-success mb-1">
                    {currentDemo.result.confidence}
                  </div>
                  <div className="text-xs text-text-soft">Уверенность</div>
                </div>
                <div className="p-3 rounded-lg bg-panel-2 text-center">
                  <div className={`text-2xl font-bold mb-1 ${
                    currentDemo.result.status === 'success' ? 'text-success' : 'text-warning'
                  }`}>
                    {currentDemo.result.status === 'success' ? '✓' : '⚠'}
                  </div>
                  <div className="text-xs text-text-soft">Статус</div>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-4 px-4 py-3 rounded-lg bg-accent text-accent-ink font-medium flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Экспортировать отчёт
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Visualization Section
function VisualizationSection() {
  const exposureData = [
    { name: 'E0', value: 12, color: '#8fd19b' },
    { name: 'E1', value: 25, color: '#e7c67b' },
    { name: 'E2', value: 35, color: '#e7c67b' },
    { name: 'E3', value: 20, color: '#e58b8b' },
    { name: 'E4', value: 8, color: '#e58b8b' },
  ];

  const trendData = [
    { month: 'Янв', e0: 10, e1: 20, e2: 30, e3: 25, e4: 15 },
    { month: 'Фев', e0: 12, e1: 22, e2: 32, e3: 22, e4: 12 },
    { month: 'Мар', e0: 15, e1: 25, e2: 35, e3: 18, e4: 7 },
    { month: 'Апр', e0: 18, e1: 28, e2: 30, e3: 15, e4: 9 },
    { month: 'Май', e0: 20, e1: 30, e2: 28, e3: 14, e4: 8 },
    { month: 'Июн', e0: 22, e1: 32, e2: 26, e3: 12, e4: 8 },
  ];

  const radarData = [
    { metric: 'Точность', value: 98 },
    { metric: 'Скорость', value: 95 },
    { metric: 'Надёжность', value: 97 },
    { metric: 'Покрытие', value: 92 },
    { metric: 'Трассируемость', value: 99 },
  ];

  return (
    <section id="аналитика" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-bg-soft via-panel to-bg-soft opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Визуализация <span className="text-gradient">аналитики</span>
          </h2>
          <p className="text-xl text-text-soft max-w-2xl mx-auto">
            Комплексный анализ данных и метрик производительности
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass border border-line-strong rounded-xl p-6"
          >
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
              <BarChart3 className="w-6 h-6 text-accent" />
              Распределение классов Exposure
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={exposureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 247, 230, 0.1)" />
                <XAxis dataKey="name" stroke="#fff7e6" />
                <YAxis stroke="#fff7e6" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0e2235', 
                    border: '1px solid rgba(255, 247, 230, 0.2)',
                    borderRadius: '8px',
                    color: '#fff7e6'
                  }} 
                />
                <Bar dataKey="value" fill="#fff7e6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass border border-line-strong rounded-xl p-6"
          >
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
              <Activity className="w-6 h-6 text-warning" />
              Метрики производительности
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255, 247, 230, 0.2)" />
                <PolarAngleAxis dataKey="metric" stroke="#fff7e6" />
                <PolarRadiusAxis stroke="#fff7e6" />
                <Radar name="Система" dataKey="value" stroke="#fff7e6" fill="#fff7e6" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass border border-line-strong rounded-xl p-6"
        >
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
            <Activity className="w-6 h-6 text-success" />
            Динамика расчётов по месяцам
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 247, 230, 0.1)" />
              <XAxis dataKey="month" stroke="#fff7e6" />
              <YAxis stroke="#fff7e6" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0e2235', 
                  border: '1px solid rgba(255, 247, 230, 0.2)',
                  borderRadius: '8px',
                  color: '#fff7e6'
                }} 
              />
              <Line type="monotone" dataKey="e0" stroke="#8fd19b" strokeWidth={2} dot={{ fill: '#8fd19b' }} />
              <Line type="monotone" dataKey="e1" stroke="#e7c67b" strokeWidth={2} dot={{ fill: '#e7c67b' }} />
              <Line type="monotone" dataKey="e2" stroke="#fff7e6" strokeWidth={2} dot={{ fill: '#fff7e6' }} />
              <Line type="monotone" dataKey="e3" stroke="#e58b8b" strokeWidth={2} dot={{ fill: '#e58b8b' }} />
              <Line type="monotone" dataKey="e4" stroke="#e58b8b" strokeWidth={2} dot={{ fill: '#e58b8b' }} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
          {[
            { label: 'Стандарт', value: 'ISO 26262', icon: Activity, color: 'accent' },
            { label: 'Параметр', value: 'E', icon: CheckCircle2, color: 'success' },
            { label: 'Анализ', value: 'HARA', icon: Zap, color: 'warning' },
            { label: 'Трассируемость', value: 'Полная', icon: Layers, color: 'accent' },
          ].map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass border border-line-strong rounded-xl p-6 text-center"
            >
              <kpi.icon className={`w-8 h-8 mx-auto mb-3 text-${kpi.color}`} />
              <div className={`text-3xl font-bold mb-2 text-${kpi.color}`}>{kpi.value}</div>
              <div className="text-sm text-text-soft">{kpi.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Benefits Section
function BenefitsSection() {
  const benefits = [
    {
      icon: Zap,
      title: 'Быстрая обработка',
      desc: 'Автоматизированная обработка данных с сохранением качества расчётов',
      color: 'warning',
    },
    {
      icon: Shield,
      title: 'Соответствие ISO 26262',
      desc: 'Полное соблюдение требований стандарта с документированием каждого шага',
      color: 'accent',
    },
    {
      icon: Activity,
      title: 'Трассируемость',
      desc: 'Прозрачный процесс с возможностью отследить каждый этап расчёта',
      color: 'success',
    },
    {
      icon: Database,
      title: 'Структурированные данные',
      desc: 'Автоматическая валидация и нормализация входных параметров',
      color: 'accent',
    },
    {
      icon: BarChart3,
      title: 'Визуализация результатов',
      desc: 'Интерактивные графики и диаграммы для анализа данных',
      color: 'warning',
    },
    {
      icon: FileText,
      title: 'Экспорт отчётов',
      desc: 'Генерация детальных отчётов в различных форматах',
      color: 'success',
    },
  ];

  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Ключевые <span className="text-gradient">преимущества</span>
          </h2>
          <p className="text-xl text-text-soft max-w-2xl mx-auto">
            Профессиональный инструмент для инженеров функциональной безопасности
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass border border-line-strong rounded-xl p-6 relative overflow-hidden group cursor-pointer"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity"
              />

              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-lg bg-${benefit.color}/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <benefit.icon className={`w-6 h-6 text-${benefit.color}`} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-text-soft leading-relaxed">{benefit.desc}</p>
              </div>

              <motion.div
                className="absolute -bottom-2 -right-2 w-24 h-24 bg-accent/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Architecture Section
function ArchitectureSection() {
  const nodes = [
    { id: 1, title: 'Источник данных', icon: Database, x: 10, y: 50 },
    { id: 2, title: 'Валидация', icon: Shield, x: 30, y: 30 },
    { id: 3, title: 'Обработка', icon: Cpu, x: 30, y: 70 },
    { id: 4, title: 'AI-агент', icon: Zap, x: 50, y: 50 },
    { id: 5, title: 'База данных', icon: Layers, x: 70, y: 30 },
    { id: 6, title: 'Результат', icon: CheckCircle2, x: 90, y: 50 },
  ];

  return (
    <section id="архитектура" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg-soft to-bg opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Архитектура <span className="text-gradient">системы</span>
          </h2>
          <p className="text-xl text-text-soft max-w-2xl mx-auto">
            Модульная структура с чёткими зонами ответственности
          </p>
        </motion.div>

        <div className="glass border border-line-strong rounded-xl p-12 relative" style={{ minHeight: '500px' }}>
          {nodes.map((node, i) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.1, zIndex: 10 }}
              className="absolute glass-strong border border-line-strong rounded-xl p-4 cursor-pointer"
              style={{ 
                left: `${node.x}%`, 
                top: `${node.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <node.icon className="w-8 h-8 text-accent mb-2 mx-auto" />
              <div className="text-sm font-semibold text-center whitespace-nowrap">{node.title}</div>
            </motion.div>
          ))}

          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {[
              { from: 0, to: 1 },
              { from: 0, to: 2 },
              { from: 1, to: 3 },
              { from: 2, to: 3 },
              { from: 3, to: 4 },
              { from: 3, to: 5 },
              { from: 4, to: 5 },
            ].map((connection, i) => {
              const from = nodes[connection.from];
              const to = nodes[connection.to];
              return (
                <motion.line
                  key={i}
                  x1={`${from.x}%`}
                  y1={`${from.y}%`}
                  x2={`${to.x}%`}
                  y2={`${to.y}%`}
                  stroke="rgba(255, 247, 230, 0.2)"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.2 }}
                />
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}

// Use Cases Section
function UseCasesSection() {
  const useCases = [
    {
      step: '01',
      title: 'Загрузка данных',
      desc: 'Пользователь загружает параметры сценария через интерфейс или API',
      icon: Database,
    },
    {
      step: '02',
      title: 'Автоматический анализ',
      desc: 'Система валидирует данные и запускает алгоритм расчёта',
      icon: Cpu,
    },
    {
      step: '03',
      title: 'AI-уточнение',
      desc: 'Агент анализирует контекст и уточняет оценку параметра E',
      icon: Zap,
    },
    {
      step: '04',
      title: 'Получение результата',
      desc: 'Пользователь получает класс Exposure с обоснованием',
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Сценарии <span className="text-gradient">использования</span>
          </h2>
          <p className="text-xl text-text-soft max-w-2xl mx-auto">
            Простой процесс от загрузки данных до получения результата
          </p>
        </motion.div>

        <div className="relative">
          {useCases.map((useCase, i) => (
            <motion.div
              key={useCase.step}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex items-center gap-8 mb-12 last:mb-0"
            >
              <div className="flex-1 text-right">
                {i % 2 === 0 && (
                  <div className="glass border border-line-strong rounded-xl p-6">
                    <h3 className="text-2xl font-bold mb-3">{useCase.title}</h3>
                    <p className="text-text-soft">{useCase.desc}</p>
                  </div>
                )}
              </div>

              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-accent/20 to-warning/20 border-2 border-accent flex items-center justify-center relative z-10"
                >
                  <useCase.icon className="w-8 h-8 text-accent" />
                </motion.div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-6xl font-bold text-panel opacity-50">
                  {useCase.step}
                </div>
                {i < useCases.length - 1 && (
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-gradient-to-b from-accent to-transparent" />
                )}
              </div>

              <div className="flex-1">
                {i % 2 === 1 && (
                  <div className="glass border border-line-strong rounded-xl p-6">
                    <h3 className="text-2xl font-bold mb-3">{useCase.title}</h3>
                    <p className="text-text-soft">{useCase.desc}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Interface Showcase Section
function InterfaceShowcase() {
  const screens = [
    { title: 'Загрузка данных', desc: 'Интуитивный интерфейс ввода', icon: Database },
    { title: 'Список сценариев', desc: 'Управление проектами', icon: Layers },
    { title: 'Визуальная аналитика', desc: 'Графики и диаграммы', icon: BarChart3 },
    { title: 'Экспорт отчёта', desc: 'Различные форматы', icon: FileText },
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-bg-soft via-panel to-bg-soft opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Интерфейсные <span className="text-gradient">возможности</span>
          </h2>
          <p className="text-xl text-text-soft max-w-2xl mx-auto">
            Продуманный UX для эффективной работы
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {screens.map((screen, i) => (
            <motion.div
              key={screen.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass border border-line-strong rounded-xl p-8 relative overflow-hidden group cursor-pointer"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity"
              />

              <div className="relative z-10">
                <screen.icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-2">{screen.title}</h3>
                <p className="text-text-soft mb-6">{screen.desc}</p>

                <div className="h-48 rounded-lg bg-panel-2 border border-line flex items-center justify-center">
                  <div className="text-text-soft text-sm">Превью интерфейса</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-16 border-t border-line relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent/20 to-warning/20 border border-line-strong flex items-center justify-center">
                <Shield className="w-5 h-5 text-accent" />
              </div>
              <span className="text-xl font-semibold">HARA Exposure</span>
            </div>
            <p className="text-text-soft text-sm leading-relaxed">
              Автоматизированный расчёт параметра E для HARA-анализа по ISO 26262
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Продукт</h4>
            <ul className="space-y-2 text-sm text-text-soft">
              <li><a href="#" className="hover:text-accent transition-colors">Возможности</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Документация</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">API</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Цены</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Ресурсы</h4>
            <ul className="space-y-2 text-sm text-text-soft">
              <li><a href="#" className="hover:text-accent transition-colors">Блог</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Примеры</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Поддержка</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Статус</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Компания</h4>
            <ul className="space-y-2 text-sm text-text-soft">
              <li><a href="#" className="hover:text-accent transition-colors">О нас</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Контакты</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Конфиденциальность</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Условия</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-line text-center text-sm text-text-soft">
          <p>© 2026 HARA Exposure. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
