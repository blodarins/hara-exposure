import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Activity, BarChart2, Shield, Cpu, Database, FileText, Download,
  ArrowRight, ChevronRight, Zap, GitBranch, Layers, CheckCircle,
  AlertTriangle, Clock, Terminal, Eye, RefreshCw, Upload, TrendingUp
} from "lucide-react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, Cell
} from "recharts";

/* ─────────────────────────────────────────────
   ТОКЕНЫ / ЦВЕТА
───────────────────────────────────────────── */
const C = {
  bg:       "#07131f",
  bgSoft:   "#0a1b2c",
  panel:    "rgba(12,32,52,0.85)",
  panel2:   "rgba(10,25,42,0.9)",
  line:     "rgba(255,247,230,0.08)",
  lineStr:  "rgba(255,247,230,0.16)",
  text:     "#fff7e6",
  soft:     "rgba(255,247,230,0.55)",
  dim:      "rgba(255,247,230,0.28)",
  accent:   "#c8e6ff",
  blue:     "#3b82f6",
  blueSoft: "rgba(59,130,246,0.15)",
  cyan:     "#06b6d4",
  amber:    "#f59e0b",
  green:    "#34d399",
  red:      "#f87171",
};

/* ─────────────────────────────────────────────
   УТИЛИТЫ
───────────────────────────────────────────── */
const ease = [0.22, 1, 0.36, 1];
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease, delay },
});
const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, ease, delay },
});

function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px", threshold });
  return [ref, inView];
}

/* ─────────────────────────────────────────────
   ДАННЫЕ
───────────────────────────────────────────── */
const DEMO_SCENARIOS = [
  {
    id: "urban-day",
    label: "Городская дорога, день",
    input: {
      roadType: "Городская дорога",
      surface: "Сухое покрытие",
      visibility: "Освещённая, дневное время",
      speed: 50,
      trafficDensity: "Умеренный поток",
      maneuver: "Следование прямо",
    },
    result: { E: "E1", value: 1, confidence: 97, source: "Flowise AI" },
  },
  {
    id: "highway-rain",
    label: "Трасса, дождь",
    input: {
      roadType: "Загородная трасса",
      surface: "Мокрое покрытие",
      visibility: "Ограниченная",
      speed: 110,
      trafficDensity: "Плотный поток",
      maneuver: "Обгон",
    },
    result: { E: "E3", value: 3, confidence: 91, source: "Flowise AI" },
  },
  {
    id: "parking",
    label: "Парковка, ночь",
    input: {
      roadType: "Парковочная зона",
      surface: "Сухое покрытие",
      visibility: "Тёмное время суток",
      speed: 10,
      trafficDensity: "Отсутствует",
      maneuver: "Парковка задним ходом",
    },
    result: { E: "E2", value: 2, confidence: 89, source: "Резервная логика" },
  },
  {
    id: "intersection",
    label: "Перекрёсток, пробка",
    input: {
      roadType: "Городской перекрёсток",
      surface: "Сухое покрытие",
      visibility: "Дневное время",
      speed: 30,
      trafficDensity: "Пробка",
      maneuver: "Поворот налево",
    },
    result: { E: "E4", value: 4, confidence: 95, source: "Flowise AI" },
  },
];

const RADAR_DATA = [
  { axis: "Скорость", value: 85 }, { axis: "Плотность", value: 72 },
  { axis: "Видимость", value: 60 }, { axis: "Покрытие", value: 90 },
  { axis: "Манёвр", value: 65 }, { axis: "Среда", value: 78 },
];

const BAR_DATA = [
  { name: "E1", value: 34, fill: C.green },
  { name: "E2", value: 28, fill: C.cyan },
  { name: "E3", value: 22, fill: C.amber },
  { name: "E4", value: 16, fill: C.red },
];

const LINE_DATA = [
  { t: "0", v: 1 }, { t: "5", v: 2 }, { t: "10", v: 1 },
  { t: "15", v: 3 }, { t: "20", v: 2 }, { t: "25", v: 4 },
  { t: "30", v: 3 }, { t: "35", v: 2 }, { t: "40", v: 1 },
];

const FLOW_STEPS = [
  { icon: Upload,    label: "Входные данные",  desc: "Загрузка JSON-сценариев или ручной ввод параметров дорожной обстановки" },
  { icon: Layers,    label: "Нормализация",    desc: "Структурирование и проверка корректности входных полей сценария" },
  { icon: Cpu,       label: "Алгоритм",        desc: "Детерминистическая оценка по матрице частотности ISO 26262" },
  { icon: Zap,       label: "AI-агент",        desc: "Flowise LLM уточняет граничные случаи и аргументирует оценку" },
  { icon: Shield,    label: "Верификация",     desc: "Контроль согласованности: сравнение AI-ответа и формульного результата" },
  { icon: FileText,  label: "Результат",       desc: "HARA-таблица с полями E, S, C, ASIL и целями безопасности" },
];

const BENEFITS = [
  { icon: Zap,        title: "Автоматизированная оценка",   desc: "Параметр E рассчитывается по алгоритму и уточняется AI-агентом без ручного вмешательства." },
  { icon: Shield,     title: "Трассируемый результат",      desc: "Каждая оценка сопровождается источником: Flowise или резервная логика." },
  { icon: GitBranch,  title: "Гибкий ввод данных",          desc: "Поддерживается массив, объект с полем scenarios и одиночный сценарий." },
  { icon: Database,   title: "Структурированный вывод",     desc: "Результат — полная HARA-таблица в формате JSON с готовыми полями для аудита." },
  { icon: Eye,        title: "Визуализация процесса",       desc: "Интерактивная симуляция дорожной обстановки и граф потока данных." },
  { icon: Download,   title: "Экспорт результатов",         desc: "Скачайте итоговый JSON или откройте симуляцию прямо из интерфейса." },
];

const ARCH_NODES = [
  { id: "ui",   x: 50,  y: 10, label: "UI",           sub: "React / JSON-ввод",     color: C.blue },
  { id: "norm", x: 20,  y: 40, label: "Нормализация",  sub: "Валидация полей",       color: C.cyan },
  { id: "algo", x: 50,  y: 40, label: "Алгоритм",      sub: "ISO 26262 матрица",     color: C.accent },
  { id: "ai",   x: 80,  y: 40, label: "Flowise AI",    sub: "LLM-агент оценки",      color: C.amber },
  { id: "db",   x: 35,  y: 70, label: "Результат",     sub: "HARA JSON",             color: C.green },
  { id: "exp",  x: 65,  y: 70, label: "Экспорт",       sub: "Таблица / отчёт",       color: "#a78bfa" },
];

const ARCH_EDGES = [
  ["ui","norm"], ["ui","algo"], ["ui","ai"],
  ["norm","algo"], ["algo","db"], ["ai","db"], ["db","exp"],
];

const SCENARIOS_TIMELINE = [
  { step: "01", title: "Загрузка данных",      desc: "Пользователь загружает JSON-файл или вставляет сценарии вручную. Поддерживаются массивы и вложенные объекты." },
  { step: "02", title: "Анализ сценария",      desc: "Система нормализует поля, проверяет обязательные параметры и отправляет сценарий в модуль оценки." },
  { step: "03", title: "AI-уточнение",         desc: "Flowise-агент анализирует граничные случаи и формирует обоснование оценки с указанием уровня уверенности." },
  { step: "04", title: "Получение результата", desc: "Пользователь видит HARA-таблицу с оценкой E, статусами и целями безопасности. Доступны экспорт и симуляция." },
];

/* ─────────────────────────────────────────────
   E-BADGES
───────────────────────────────────────────── */
const E_COLORS = { E1: C.green, E2: C.cyan, E3: C.amber, E4: C.red };

function EBadge({ level, size = "sm" }) {
  const color = E_COLORS[level] || C.soft;
  const sz = size === "lg" ? "text-2xl px-5 py-2 font-black" : "text-xs px-3 py-1 font-bold";
  return (
    <span
      className={`inline-flex items-center rounded-full border ${sz}`}
      style={{ color, borderColor: color + "55", background: color + "18", letterSpacing: "0.04em" }}
    >
      {level}
    </span>
  );
}

/* ─────────────────────────────────────────────
   ANIMATED FLOW LINE (SVG)
───────────────────────────────────────────── */
function FlowLine({ x1, y1, x2, y2, delay = 0, color = C.blue }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  return (
    <motion.line
      x1={x1} y1={y1} x2={x2} y2={y2}
      stroke={color} strokeWidth="1.5" strokeOpacity="0.5"
      strokeDasharray={len}
      initial={{ strokeDashoffset: len }}
      animate={{ strokeDashoffset: 0 }}
      transition={{ duration: 1.2, ease, delay }}
    />
  );
}

/* ─────────────────────────────────────────────
   NAV
───────────────────────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav
      {...fadeIn(0)}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(7,19,31,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? `1px solid ${C.line}` : "1px solid transparent",
        transition: "all 0.4s ease",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #0891b2)", color: "#fff" }}
          >H</div>
          <span className="font-semibold text-sm tracking-tight" style={{ color: C.text }}>
            HARA<span style={{ color: C.dim }}>·</span>Analysis
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Процесс", "Демонстрация", "Аналитика", "Архитектура"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}
              className="text-sm transition-colors duration-200 hover:opacity-100"
              style={{ color: C.soft, textDecoration: "none" }}
            >{item}</a>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(59,130,246,0.4)" }}
          whileTap={{ scale: 0.97 }}
          className="text-sm font-semibold px-5 py-2 rounded-lg"
          style={{ background: C.blue, color: "#fff", border: "none", cursor: "pointer" }}
        >
          Открыть сервис
        </motion.button>
      </div>
    </motion.nav>
  );
}

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function HeroFloatingCard({ children, style }) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, repeatType: "loop" }}
      style={{
        background: C.panel, border: `1px solid ${C.lineStr}`,
        borderRadius: 12, padding: "12px 16px", backdropFilter: "blur(12px)",
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 120]);

  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 80 }}>
      {/* Moving gradient bg */}
      <motion.div style={{ y: bgY, position: "absolute", inset: 0, pointerEvents: "none" }}>
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute", top: "-10%", left: "40%",
            width: 700, height: 700, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          style={{
            position: "absolute", top: "30%", right: "-5%",
            width: 500, height: 500, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Grid pattern */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.3,
        backgroundImage: `linear-gradient(rgba(255,247,230,0.04) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,247,230,0.04) 1px, transparent 1px)`,
        backgroundSize: "48px 48px",
      }} />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <motion.div {...fadeUp(0.1)} className="flex items-center gap-2 mb-6">
              <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: C.blueSoft, color: C.accent, border: `1px solid rgba(59,130,246,0.3)` }}>
                ISO 26262 · HARA Analysis
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.2)} className="font-bold leading-tight mb-6" style={{ color: C.text, fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.03em" }}>
              Автоматизированная<br />
              <span style={{ background: "linear-gradient(135deg, #60a5fa, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                оценка параметра E
              </span><br />
              в HARA-анализе
            </motion.h1>

            <motion.p {...fadeUp(0.3)} className="text-lg mb-8 leading-relaxed max-w-md" style={{ color: C.soft }}>
              Структурированная обработка дорожных сценариев, алгоритмический расчёт частотности и AI-обоснование результата по стандарту ISO 26262.
            </motion.p>

            <motion.div {...fadeUp(0.4)} className="flex items-center gap-4 flex-wrap">
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: "0 0 28px rgba(59,130,246,0.45)" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold"
                style={{ background: "linear-gradient(135deg, #2563eb, #0891b2)", color: "#fff", border: "none", cursor: "pointer" }}
              >
                Начать оценку <ArrowRight size={15} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, borderColor: C.lineStr }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold"
                style={{ background: "transparent", color: C.text, border: `1px solid ${C.line}`, cursor: "pointer" }}
              >
                <Eye size={15} /> Демонстрация
              </motion.button>
            </motion.div>
          </div>

          {/* Right — floating cards */}
          <motion.div {...fadeIn(0.5)} style={{ position: "relative", height: 420 }}>

            {/* Main interface mock */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
              style={{
                position: "absolute", top: 20, left: 0, right: 0,
                background: C.panel, border: `1px solid ${C.lineStr}`,
                borderRadius: 16, overflow: "hidden", backdropFilter: "blur(16px)",
              }}
            >
              <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: `1px solid ${C.line}` }}>
                {["#ef4444","#f59e0b","#22c55e"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
                <span className="text-xs ml-2" style={{ color: C.dim }}>hara-analysis · scenario-eval</span>
              </div>
              <div className="grid grid-cols-3 divide-x p-0" style={{ divideColor: C.line }}>
                <div className="p-4">
                  <div className="text-xs mb-3 font-semibold" style={{ color: C.dim }}>ВХОДНЫЕ ДАННЫЕ</div>
                  {[["roadType","Городская дорога"],["speed","50 км/ч"],["surface","Сухое"],["traffic","Умеренный"]].map(([k,v]) => (
                    <div key={k} className="flex justify-between items-center mb-2">
                      <span className="text-xs" style={{ color: C.dim, fontFamily: "monospace" }}>{k}</span>
                      <span className="text-xs" style={{ color: C.text }}>{v}</span>
                    </div>
                  ))}
                </div>
                <div className="p-4 flex flex-col items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    style={{ width: 32, height: 32, border: `2px solid ${C.blue}`, borderTopColor: "transparent", borderRadius: "50%", marginBottom: 8 }}
                  />
                  <span className="text-xs" style={{ color: C.blue }}>Flowise AI</span>
                  <span className="text-xs mt-1" style={{ color: C.dim }}>обработка…</span>
                </div>
                <div className="p-4">
                  <div className="text-xs mb-3 font-semibold" style={{ color: C.dim }}>РЕЗУЛЬТАТ</div>
                  <div className="flex items-center gap-2 mb-3">
                    <EBadge level="E1" size="lg" />
                  </div>
                  <div className="text-xs mb-1" style={{ color: C.dim }}>Уверенность</div>
                  <div className="flex items-center gap-2">
                    <div style={{ flex: 1, height: 4, background: C.line, borderRadius: 2 }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "97%" }}
                        transition={{ delay: 1, duration: 1.2, ease }}
                        style={{ height: "100%", background: C.green, borderRadius: 2 }}
                      />
                    </div>
                    <span className="text-xs font-bold" style={{ color: C.green }}>97%</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating chips */}
            <HeroFloatingCard style={{ position: "absolute", bottom: 30, left: -20, width: 180 }}>
              <div className="flex items-center gap-2">
                <CheckCircle size={14} style={{ color: C.green }} />
                <span className="text-xs font-semibold" style={{ color: C.text }}>24 сценария</span>
              </div>
              <div className="text-xs mt-1" style={{ color: C.dim }}>обработано за 1.4 с</div>
            </HeroFloatingCard>

            <HeroFloatingCard style={{ position: "absolute", bottom: 90, right: -10, width: 160, animationDelay: "1s" }}>
              <div className="flex items-center gap-2 mb-1">
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.green, boxShadow: `0 0 6px ${C.green}` }} />
                <span className="text-xs font-semibold" style={{ color: C.text }}>Flowise онлайн</span>
              </div>
              <div className="flex gap-1 mt-1">
                {[C.green, C.cyan, C.amber, C.red].map((c, i) => (
                  <div key={i} style={{ width: 24, height: 4, borderRadius: 2, background: c, opacity: 0.7 }} />
                ))}
              </div>
            </HeroFloatingCard>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FLOW PROCESS
───────────────────────────────────────────── */
function FlowProcess() {
  const [ref, inView] = useReveal();

  return (
    <section id="процесс" ref={ref} style={{ padding: "100px 0" }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          className="text-center mb-16"
        >
          <div className="text-xs font-semibold mb-3 tracking-widest uppercase" style={{ color: C.blue }}>Архитектура процесса</div>
          <h2 className="text-3xl font-bold mb-4" style={{ color: C.text, letterSpacing: "-0.02em" }}>
            От сценария до результата
          </h2>
          <p className="max-w-lg mx-auto text-sm leading-relaxed" style={{ color: C.soft }}>
            Каждый шаг обработки трассируем, каждая оценка обоснована источником — алгоритмом или AI-агентом.
          </p>
        </motion.div>

        <div className="relative flex flex-wrap justify-center gap-4 items-start">
          {FLOW_STEPS.map((step, i) => (
            <div key={step.label} className="flex items-center gap-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.6, ease }}
                whileHover={{ y: -6, boxShadow: `0 0 24px rgba(59,130,246,0.25)` }}
                className="relative w-44 cursor-default"
                style={{
                  background: C.panel, border: `1px solid ${C.lineStr}`,
                  borderRadius: 14, padding: "20px 16px", backdropFilter: "blur(12px)",
                  transition: "box-shadow 0.3s",
                }}
              >
                <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ background: "rgba(59,130,246,0.12)", border: `1px solid rgba(59,130,246,0.2)` }}>
                  <step.icon size={16} style={{ color: C.blue }} />
                </div>
                <div className="text-xs font-bold mb-2" style={{ color: C.text }}>{step.label}</div>
                <div className="text-xs leading-relaxed" style={{ color: C.dim }}>{step.desc}</div>
                <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: C.bg, border: `1px solid ${C.lineStr}`, color: C.dim }}>
                  {i + 1}
                </div>
              </motion.div>
              {i < FLOW_STEPS.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={inView ? { opacity: 1, scaleX: 1 } : {}}
                  transition={{ delay: 0.1 * i + 0.5, duration: 0.4, ease }}
                  style={{ transformOrigin: "left" }}
                >
                  <ChevronRight size={16} style={{ color: C.dim }} />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   INTERACTIVE DEMO
───────────────────────────────────────────── */
function Demo() {
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(false);
  const [shown, setShown] = useState(false);
  const [ref, inView] = useReveal();

  const scenario = DEMO_SCENARIOS[active];

  function runEval(idx) {
    setShown(false);
    setLoading(true);
    setActive(idx);
    setTimeout(() => { setLoading(false); setShown(true); }, 1400);
  }

  useEffect(() => { if (inView && !shown) runEval(0); }, [inView]);

  return (
    <section id="демонстрация" ref={ref} style={{ padding: "80px 0" }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          className="text-center mb-12"
        >
          <div className="text-xs font-semibold mb-3 tracking-widest uppercase" style={{ color: C.cyan }}>Интерактивная демонстрация</div>
          <h2 className="text-3xl font-bold" style={{ color: C.text, letterSpacing: "-0.02em" }}>Оценка в действии</h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap justify-center">
          {DEMO_SCENARIOS.map((s, i) => (
            <motion.button
              key={s.id}
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={() => runEval(i)}
              className="text-xs px-4 py-2 rounded-lg font-medium"
              style={{
                background: active === i ? C.blueSoft : "transparent",
                color: active === i ? C.accent : C.soft,
                border: `1px solid ${active === i ? "rgba(59,130,246,0.4)" : C.line}`,
                cursor: "pointer", transition: "all 0.2s",
              }}
            >
              {s.label}
            </motion.button>
          ))}
        </div>

        {/* Demo layout */}
        <div className="grid md:grid-cols-3 gap-4">
          {/* Input */}
          <div style={{ background: C.panel, border: `1px solid ${C.lineStr}`, borderRadius: 16, overflow: "hidden" }}>
            <div className="px-5 py-4 flex items-center gap-2" style={{ borderBottom: `1px solid ${C.line}` }}>
              <Terminal size={14} style={{ color: C.blue }} />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: C.dim }}>Входные данные</span>
            </div>
            <div className="p-5">
              <div className="rounded-lg p-4 font-mono text-xs leading-relaxed" style={{ background: "rgba(0,0,0,0.3)", color: C.soft }}>
                <span style={{ color: C.dim }}>{"{"}</span><br />
                {Object.entries(scenario.input).map(([k, v]) => (
                  <div key={k} className="ml-3">
                    <span style={{ color: C.cyan }}>"{k}"</span>
                    <span style={{ color: C.dim }}>: </span>
                    <span style={{ color: C.amber }}>"{v}"</span>,
                  </div>
                ))}
                <span style={{ color: C.dim }}>{"}"}</span>
              </div>
            </div>
          </div>

          {/* Processing */}
          <div style={{ background: C.panel, border: `1px solid ${C.lineStr}`, borderRadius: 16, overflow: "hidden" }}>
            <div className="px-5 py-4 flex items-center gap-2" style={{ borderBottom: `1px solid ${C.line}` }}>
              <Cpu size={14} style={{ color: C.amber }} />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: C.dim }}>Обработка</span>
            </div>
            <div className="p-5 flex flex-col gap-4">
              {[
                { label: "Валидация", icon: CheckCircle, done: true },
                { label: "ISO 26262 матрица", icon: Layers, done: true },
                { label: "Flowise AI-агент", icon: Zap, done: !loading },
                { label: "Верификация", icon: Shield, done: !loading && shown },
              ].map(({ label, icon: Icon, done }) => (
                <div key={label} className="flex items-center gap-3">
                  <div style={{
                    width: 28, height: 28, borderRadius: 8,
                    background: done ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${done ? "rgba(52,211,153,0.3)" : C.line}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.4s",
                  }}>
                    {loading && label === "Flowise AI-агент" ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        style={{ width: 12, height: 12, border: `2px solid ${C.amber}`, borderTopColor: "transparent", borderRadius: "50%" }}
                      />
                    ) : (
                      <Icon size={12} style={{ color: done ? C.green : C.dim }} />
                    )}
                  </div>
                  <span className="text-xs" style={{ color: done ? C.text : C.dim }}>{label}</span>
                  {done && <CheckCircle size={10} style={{ color: C.green, marginLeft: "auto" }} />}
                </div>
              ))}
            </div>
          </div>

          {/* Result */}
          <div style={{ background: C.panel, border: `1px solid ${C.lineStr}`, borderRadius: 16, overflow: "hidden" }}>
            <div className="px-5 py-4 flex items-center gap-2" style={{ borderBottom: `1px solid ${C.line}` }}>
              <Activity size={14} style={{ color: C.green }} />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: C.dim }}>Результат</span>
            </div>
            <div className="p-5">
              <AnimatePresence mode="wait">
                {shown ? (
                  <motion.div
                    key={scenario.id}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <EBadge level={scenario.result.E} size="lg" />
                      <div>
                        <div className="text-xs" style={{ color: C.dim }}>Параметр E</div>
                        <div className="text-sm font-bold" style={{ color: C.text }}>Уровень {scenario.result.value} из 4</div>
                      </div>
                    </div>
                    <div className="mb-4">
                      <div className="flex justify-between text-xs mb-1" style={{ color: C.dim }}>
                        <span>Уверенность</span>
                        <span style={{ color: C.green, fontWeight: 700 }}>{scenario.result.confidence}%</span>
                      </div>
                      <div style={{ height: 5, background: C.line, borderRadius: 3 }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${scenario.result.confidence}%` }}
                          transition={{ duration: 0.8, ease }}
                          style={{ height: "100%", background: C.green, borderRadius: 3 }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs px-3 py-2 rounded-lg" style={{ background: C.blueSoft, color: C.accent }}>
                      <Zap size={11} />
                      <span>Источник: {scenario.result.source}</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div key="loading" className="flex flex-col items-center justify-center py-6 gap-3"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                      style={{ width: 36, height: 36, border: `3px solid ${C.line}`, borderTopColor: C.blue, borderRadius: "50%" }}
                    />
                    <span className="text-xs" style={{ color: C.dim }}>Вычисление…</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   ANALYTICS
───────────────────────────────────────────── */
const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: C.panel2, border: `1px solid ${C.lineStr}`, borderRadius: 8, padding: "8px 12px" }}>
      <div className="text-xs font-bold" style={{ color: C.text }}>{payload[0]?.value}</div>
      <div className="text-xs" style={{ color: C.dim }}>сценариев</div>
    </div>
  );
};

function Analytics() {
  const [ref, inView] = useReveal();

  const kpis = [
    { label: "Всего сценариев", value: "1 247", delta: "+12% за месяц", color: C.blue },
    { label: "Среднее время",   value: "1.4 с",  delta: "на сценарий",   color: C.cyan },
    { label: "Точность AI",     value: "93.4%",  delta: "совпадение",    color: C.green },
    { label: "E4 / ревью",      value: "16 / 8", delta: "требуют внимания", color: C.amber },
  ];

  return (
    <section id="аналитика" ref={ref} style={{ padding: "100px 0" }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          className="text-center mb-12"
        >
          <div className="text-xs font-semibold mb-3 tracking-widest uppercase" style={{ color: C.amber }}>Визуализация</div>
          <h2 className="text-3xl font-bold" style={{ color: C.text, letterSpacing: "-0.02em" }}>Аналитика расчётов</h2>
        </motion.div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08 * i, duration: 0.5, ease }}
              whileHover={{ y: -3 }}
              style={{ background: C.panel, border: `1px solid ${C.lineStr}`, borderRadius: 14, padding: "20px" }}
            >
              <div className="text-2xl font-black mb-1" style={{ color: k.color, letterSpacing: "-0.03em" }}>{k.value}</div>
              <div className="text-xs font-semibold mb-1" style={{ color: C.text }}>{k.label}</div>
              <div className="text-xs" style={{ color: C.dim }}>{k.delta}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6, ease }}
            style={{ background: C.panel, border: `1px solid ${C.lineStr}`, borderRadius: 16, padding: 20 }}
          >
            <div className="text-xs font-bold mb-4 uppercase tracking-wider" style={{ color: C.dim }}>Распределение E</div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={BAR_DATA} barCategoryGap="30%">
                <XAxis dataKey="name" tick={{ fill: C.dim, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {BAR_DATA.map((d, i) => <Cell key={i} fill={d.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6, ease }}
            style={{ background: C.panel, border: `1px solid ${C.lineStr}`, borderRadius: 16, padding: 20 }}
          >
            <div className="text-xs font-bold mb-4 uppercase tracking-wider" style={{ color: C.dim }}>Профиль параметров</div>
            <ResponsiveContainer width="100%" height={180}>
              <RadarChart data={RADAR_DATA}>
                <PolarGrid stroke={C.line} />
                <PolarAngleAxis dataKey="axis" tick={{ fill: C.dim, fontSize: 9 }} />
                <Radar dataKey="value" stroke={C.blue} fill={C.blue} fillOpacity={0.15} strokeWidth={1.5} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Line */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6, ease }}
            style={{ background: C.panel, border: `1px solid ${C.lineStr}`, borderRadius: 16, padding: 20 }}
          >
            <div className="text-xs font-bold mb-4 uppercase tracking-wider" style={{ color: C.dim }}>Динамика E по сценариям</div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={LINE_DATA}>
                <XAxis dataKey="t" tick={{ fill: C.dim, fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 4]} hide />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="v" stroke={C.cyan} strokeWidth={2} dot={{ r: 3, fill: C.cyan }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   BENEFITS
───────────────────────────────────────────── */
function Benefits() {
  const [ref, inView] = useReveal();
  return (
    <section style={{ padding: "100px 0" }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          ref={ref} className="text-center mb-14"
        >
          <div className="text-xs font-semibold mb-3 tracking-widest uppercase" style={{ color: "#a78bfa" }}>Преимущества</div>
          <h2 className="text-3xl font-bold" style={{ color: C.text, letterSpacing: "-0.02em" }}>Почему HARA Analysis</h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BENEFITS.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.07 * i, duration: 0.6, ease }}
              whileHover={{ y: -5, boxShadow: "0 0 24px rgba(59,130,246,0.15)", borderColor: "rgba(59,130,246,0.3)" }}
              style={{
                background: C.panel, border: `1px solid ${C.lineStr}`,
                borderRadius: 16, padding: 24, cursor: "default",
                transition: "box-shadow 0.3s, border-color 0.3s",
              }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
                <b.icon size={18} style={{ color: C.blue }} />
              </div>
              <div className="font-semibold mb-2 text-sm" style={{ color: C.text }}>{b.title}</div>
              <div className="text-xs leading-relaxed" style={{ color: C.soft }}>{b.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   ARCHITECTURE
───────────────────────────────────────────── */
function Architecture() {
  const [ref, inView] = useReveal();
  const W = 600, H = 280;

  const nodePos = ARCH_NODES.map(n => ({
    ...n, cx: (n.x / 100) * W, cy: (n.y / 100) * H,
  }));

  function getNode(id) { return nodePos.find(n => n.id === id); }

  return (
    <section id="архитектура" ref={ref} style={{ padding: "100px 0" }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          className="text-center mb-14"
        >
          <div className="text-xs font-semibold mb-3 tracking-widest uppercase" style={{ color: C.green }}>Архитектура</div>
          <h2 className="text-3xl font-bold" style={{ color: C.text, letterSpacing: "-0.02em" }}>Как это устроено</h2>
        </motion.div>

        <div className="flex justify-center">
          <div style={{
            background: C.panel, border: `1px solid ${C.lineStr}`,
            borderRadius: 20, padding: 40, maxWidth: 700, width: "100%",
          }}>
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", overflow: "visible" }}>
              {/* Edges */}
              {inView && ARCH_EDGES.map(([a, b], i) => {
                const na = getNode(a), nb = getNode(b);
                if (!na || !nb) return null;
                return <FlowLine key={`${a}-${b}`} x1={na.cx} y1={na.cy} x2={nb.cx} y2={nb.cy} delay={0.2 + i * 0.12} color={C.line} />;
              })}
              {/* Nodes */}
              {nodePos.map((n, i) => (
                <motion.g key={n.id}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  <circle cx={n.cx} cy={n.cy} r={28} fill={n.color + "18"} stroke={n.color + "60"} strokeWidth={1} />
                  <text x={n.cx} y={n.cy - 4} textAnchor="middle" fill={n.color} fontSize={9} fontWeight="700">{n.label}</text>
                  <text x={n.cx} y={n.cy + 8} textAnchor="middle" fill={C.dim} fontSize={7}>{n.sub}</text>
                </motion.g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   TIMELINE
───────────────────────────────────────────── */
function Timeline() {
  const [ref, inView] = useReveal();
  return (
    <section style={{ padding: "100px 0" }}>
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          ref={ref} transition={{ duration: 0.6, ease }}
          className="text-center mb-14"
        >
          <div className="text-xs font-semibold mb-3 tracking-widest uppercase" style={{ color: C.red }}>Сценарий использования</div>
          <h2 className="text-3xl font-bold" style={{ color: C.text, letterSpacing: "-0.02em" }}>Путь пользователя</h2>
        </motion.div>

        <div className="relative">
          <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: C.line, transform: "translateX(-50%)" }} />

          {SCENARIOS_TIMELINE.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.6, ease }}
              className={`relative flex ${i % 2 === 0 ? "justify-end pr-12" : "justify-start pl-12"} mb-10`}
              style={{ width: "50%", marginLeft: i % 2 === 0 ? 0 : "50%" }}
            >
              <div style={{
                background: C.panel, border: `1px solid ${C.lineStr}`,
                borderRadius: 14, padding: 20, maxWidth: 280,
              }}>
                <div className="text-xs font-black mb-2" style={{ color: C.blue, letterSpacing: "0.1em" }}>{s.step}</div>
                <div className="text-sm font-semibold mb-2" style={{ color: C.text }}>{s.title}</div>
                <div className="text-xs leading-relaxed" style={{ color: C.soft }}>{s.desc}</div>
              </div>
              {/* dot */}
              <div style={{
                position: "absolute",
                [i % 2 === 0 ? "right" : "left"]: -7,
                top: "50%", transform: "translateY(-50%)",
                width: 14, height: 14, borderRadius: "50%",
                background: C.bg, border: `2px solid ${C.blue}`,
                boxShadow: `0 0 8px ${C.blue}`,
              }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${C.line}`, padding: "60px 0 40px" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black" style={{ background: "linear-gradient(135deg,#1d4ed8,#0891b2)", color: "#fff" }}>H</div>
              <span className="font-semibold text-sm" style={{ color: C.text }}>HARA Analysis</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: C.dim }}>
              Автоматизированная оценка параметра E по ISO 26262. Разработано для команд функциональной безопасности.
            </p>
          </div>
          {[
            { title: "Сервис", links: ["Оценка сценариев", "Симуляция", "HARA-таблица", "Экспорт"] },
            { title: "Документация", links: ["ISO 26262", "API Reference", "Примеры сценариев", "FAQ"] },
            { title: "Проект", links: ["О системе", "Архитектура", "Технологии", "Контакт"] },
          ].map(col => (
            <div key={col.title}>
              <div className="text-xs font-bold mb-4 uppercase tracking-wider" style={{ color: C.soft }}>{col.title}</div>
              {col.links.map(l => (
                <div key={l} className="text-xs mb-2 cursor-pointer transition-colors hover:opacity-100" style={{ color: C.dim }}>{l}</div>
              ))}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between flex-wrap gap-4 pt-6" style={{ borderTop: `1px solid ${C.line}` }}>
          <span className="text-xs" style={{ color: C.dim }}>© 2025 HARA Analysis System · РТУ МИРЭА · Институт искусственного интеллекта</span>
          <span className="text-xs" style={{ color: C.dim }}>ISO 26262 · Функциональная безопасность · HARA</span>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────
   ROOT
───────────────────────────────────────────── */
export default function HARALanding() {
  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Nav />
      <Hero />
      <FlowProcess />
      <Demo />
      <Analytics />
      <Benefits />
      <Architecture />
      <Timeline />
      <Footer />
    </div>
  );
}
