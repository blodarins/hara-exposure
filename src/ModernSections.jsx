// Продолжение LandingPageModern.jsx - современные секции

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Database, Cpu, Shield, Zap, CheckCircle2, Layers, ChevronRight
} from 'lucide-react';

// Process Flow с линейной схемой
export function ProcessFlowModern({ processingStep }) {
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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Прозрачный поток <span className="text-gradient">обработки</span>
          </h2>
          <p className="text-xl text-text-soft max-w-2xl mx-auto">
            От входных данных до результата за 6 этапов
          </p>
        </motion.div>

        {/* Горизонтальная схема с линией */}
        <div className="relative">
          {/* Основная линия прогресса */}
          <div className="absolute top-12 left-0 right-0 h-1 bg-line-strong hidden lg:block">
            <motion.div
              className="h-full bg-gradient-to-r from-accent via-warning to-success"
              initial={{ width: 0 }}
              animate={{ 
                width: `${((processingStep + 1) / steps.length) * 100}%` 
              }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* Этапы */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative"
              >
                {/* Иконка */}
                <motion.div
                  className={`relative z-10 w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4 transition-all ${
                    processingStep >= i
                      ? 'bg-accent text-accent-ink shadow-lg shadow-accent/30'
                      : 'bg-panel-2 text-text-soft border border-line-strong'
                  }`}
                  animate={processingStep === i ? {
                    scale: [1, 1.1, 1],
                  } : {}}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <step.icon className="w-10 h-10" />
                  
                  {/* Пульсирующее кольцо для активного этапа */}
                  {processingStep === i && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-accent"
                      animate={{
                        scale: [1, 1.3],
                        opacity: [0.8, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                      }}
                    />
                  )}
                </motion.div>

                {/* Текст */}
                <div className="text-center">
                  <h3 className={`text-sm font-semibold mb-1 transition-colors ${
                    processingStep >= i ? 'text-accent' : 'text-text'
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-xs text-text-soft">{step.desc}</p>
                </div>

                {/* Стрелка между этапами (только на десктопе) */}
                {i < steps.length - 1 && (
                  <motion.div
                    className="hidden lg:block absolute top-12 -right-2 z-20"
                    animate={processingStep === i ? {
                      x: [0, 5, 0],
                    } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <ChevronRight className={`w-6 h-6 ${
                      processingStep >= i ? 'text-accent' : 'text-line-strong'
                    }`} />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer с современными эффектами
export function FooterModern() {
  return (
    <footer className="py-12 border-t border-line relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Логотип и описание */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center">
              <img src="/assets/gerb.png" alt="Герб" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <div className="text-lg font-semibold">HARA Exposure</div>
              <div className="text-sm text-text-soft">ISO 26262 HARA Analysis</div>
            </div>
          </motion.div>

          {/* Копирайт */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-sm text-text-soft"
          >
            © 2026 HARA Exposure
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
