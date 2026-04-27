import React from 'react';
import { motion } from 'framer-motion';

// Продвинутые варианты анимаций появления
export const advancedAnimations = {
  // 3D flip появление
  flip3D: {
    initial: { 
      rotateX: -90, 
      opacity: 0,
      transformPerspective: 1000,
    },
    animate: { 
      rotateX: 0, 
      opacity: 1,
      transformPerspective: 1000,
    },
    transition: {
      duration: 0.8,
      ease: [0.6, 0.05, 0.01, 0.9],
    },
  },

  // Морфинг появление
  morph: {
    initial: { 
      scale: 0,
      borderRadius: '100%',
      opacity: 0,
    },
    animate: { 
      scale: 1,
      borderRadius: '12px',
      opacity: 1,
    },
    transition: {
      duration: 0.7,
      ease: [0.34, 1.56, 0.64, 1],
    },
  },

  // Глитч эффект
  glitch: {
    initial: { 
      x: -100,
      opacity: 0,
      filter: 'blur(10px)',
    },
    animate: { 
      x: [0, -5, 5, -2, 2, 0],
      opacity: [0, 0.5, 1, 1, 1, 1],
      filter: ['blur(10px)', 'blur(5px)', 'blur(0px)', 'blur(0px)', 'blur(0px)', 'blur(0px)'],
    },
    transition: {
      duration: 0.6,
      times: [0, 0.2, 0.4, 0.6, 0.8, 1],
    },
  },

  // Волновое появление
  wave: {
    initial: { 
      scaleX: 0,
      opacity: 0,
      transformOrigin: 'left',
    },
    animate: { 
      scaleX: 1,
      opacity: 1,
    },
    transition: {
      duration: 0.8,
      ease: [0.6, 0.05, 0.01, 0.9],
    },
  },

  // Взрыв частиц
  explode: {
    initial: { 
      scale: 0.3,
      opacity: 0,
      filter: 'blur(20px)',
    },
    animate: { 
      scale: [0.3, 1.2, 1],
      opacity: [0, 1, 1],
      filter: ['blur(20px)', 'blur(5px)', 'blur(0px)'],
    },
    transition: {
      duration: 0.7,
      times: [0, 0.6, 1],
      ease: 'easeOut',
    },
  },

  // Складывание
  fold: {
    initial: { 
      scaleY: 0,
      opacity: 0,
      transformOrigin: 'top',
    },
    animate: { 
      scaleY: 1,
      opacity: 1,
    },
    transition: {
      duration: 0.6,
      ease: [0.6, 0.05, 0.01, 0.9],
    },
  },

  // Спиральное появление
  spiral: {
    initial: { 
      scale: 0,
      rotate: -180,
      opacity: 0,
    },
    animate: { 
      scale: 1,
      rotate: 0,
      opacity: 1,
    },
    transition: {
      duration: 0.8,
      ease: [0.34, 1.56, 0.64, 1],
    },
  },

  // Жидкое появление
  liquid: {
    initial: { 
      scaleY: 0,
      scaleX: 1.5,
      opacity: 0,
      transformOrigin: 'bottom',
    },
    animate: { 
      scaleY: [0, 1.2, 1],
      scaleX: [1.5, 0.9, 1],
      opacity: [0, 1, 1],
    },
    transition: {
      duration: 0.9,
      times: [0, 0.6, 1],
      ease: 'easeOut',
    },
  },

  // Магнитное притяжение
  magnetic: {
    initial: { 
      x: -200,
      y: -200,
      scale: 0.5,
      opacity: 0,
      rotate: -45,
    },
    animate: { 
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      rotate: 0,
    },
    transition: {
      duration: 0.8,
      ease: [0.6, 0.05, 0.01, 0.9],
    },
  },

  // Голографическое появление
  hologram: {
    initial: { 
      opacity: 0,
      filter: 'blur(10px) brightness(2)',
      scale: 1.2,
    },
    animate: { 
      opacity: [0, 0.5, 1, 0.8, 1],
      filter: ['blur(10px) brightness(2)', 'blur(5px) brightness(1.5)', 'blur(0px) brightness(1)', 'blur(0px) brightness(1)', 'blur(0px) brightness(1)'],
      scale: [1.2, 1.1, 1, 1, 1],
    },
    transition: {
      duration: 1,
      times: [0, 0.3, 0.6, 0.8, 1],
    },
  },
};

// Продвинутые hover эффекты
export const advancedHoverEffects = {
  // 3D наклон
  tilt3D: {
    whileHover: {
      rotateX: 5,
      rotateY: 5,
      scale: 1.05,
      transition: { duration: 0.3 },
    },
    whileTap: {
      scale: 0.98,
    },
  },

  // Магнитный эффект
  magnetic: {
    whileHover: {
      scale: 1.05,
      boxShadow: '0 20px 60px rgba(255, 247, 230, 0.3)',
      transition: { duration: 0.3 },
    },
  },

  // Глитч hover
  glitchHover: {
    whileHover: {
      x: [0, -2, 2, -1, 1, 0],
      transition: { duration: 0.3 },
    },
  },

  // Пульсация
  pulse: {
    whileHover: {
      scale: [1, 1.05, 1.02, 1.05, 1],
      transition: { duration: 0.6, repeat: Infinity },
    },
  },

  // Свечение
  glow: {
    whileHover: {
      boxShadow: [
        '0 0 20px rgba(255, 247, 230, 0.3)',
        '0 0 40px rgba(255, 247, 230, 0.5)',
        '0 0 20px rgba(255, 247, 230, 0.3)',
      ],
      transition: { duration: 1, repeat: Infinity },
    },
  },

  // Поднятие с тенью
  lift: {
    whileHover: {
      y: -10,
      boxShadow: '0 30px 60px rgba(0, 0, 0, 0.3)',
      transition: { duration: 0.3 },
    },
  },

  // Морфинг границ
  morphBorder: {
    whileHover: {
      borderRadius: ['12px', '24px', '12px'],
      transition: { duration: 0.6 },
    },
  },
};

// Компонент с продвинутой анимацией
export function AdvancedAnimatedCard({ 
  children, 
  animationType = 'morph', 
  hoverEffect = 'tilt3D',
  delay = 0,
  className = '',
}) {
  const animation = advancedAnimations[animationType];
  const hover = advancedHoverEffects[hoverEffect];

  return (
    <motion.div
      initial={animation.initial}
      whileInView={animation.animate}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ ...animation.transition, delay }}
      {...hover}
      className={className}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </motion.div>
  );
}

// Stagger контейнер для последовательного появления
export function StaggerContainer({ children, staggerDelay = 0.1 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={{
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

// Компонент с параллакс эффектом
export function ParallaxCard({ children, depth = 50, className = '' }) {
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
  const cardRef = React.useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: mousePosition.y * -10,
        rotateY: mousePosition.x * 10,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={className}
      style={{ 
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
    >
      <motion.div
        animate={{
          x: mousePosition.x * depth,
          y: mousePosition.y * depth,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

// Компонент с морфинг градиентом
export function MorphingGradient({ className = '' }) {
  return (
    <motion.div
      className={`absolute inset-0 ${className}`}
      animate={{
        background: [
          'linear-gradient(135deg, rgba(255, 247, 230, 0.1) 0%, rgba(231, 198, 123, 0.1) 100%)',
          'linear-gradient(225deg, rgba(231, 198, 123, 0.1) 0%, rgba(143, 209, 155, 0.1) 100%)',
          'linear-gradient(315deg, rgba(143, 209, 155, 0.1) 0%, rgba(255, 247, 230, 0.1) 100%)',
          'linear-gradient(45deg, rgba(255, 247, 230, 0.1) 0%, rgba(231, 198, 123, 0.1) 100%)',
          'linear-gradient(135deg, rgba(255, 247, 230, 0.1) 0%, rgba(231, 198, 123, 0.1) 100%)',
        ],
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  );
}

// Компонент с анимированной рамкой
export function AnimatedBorder({ children, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <motion.div
        className="absolute inset-0 rounded-xl"
        style={{
          background: 'linear-gradient(90deg, #fff7e6, #e7c67b, #8fd19b, #fff7e6)',
          backgroundSize: '300% 100%',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 0%', '0% 0%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      <div className="relative m-[2px] rounded-xl bg-panel">
        {children}
      </div>
    </div>
  );
}

// Компонент с частицами при hover
export function ParticleHover({ children, className = '' }) {
  const [particles, setParticles] = React.useState([]);

  const handleMouseEnter = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
    }));
    setParticles(newParticles);

    setTimeout(() => setParticles([]), 1000);
  };

  return (
    <div 
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={handleMouseEnter}
    >
      {children}
      
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-accent rounded-full pointer-events-none"
          initial={{ 
            x: particle.x, 
            y: particle.y,
            scale: 0,
            opacity: 1,
          }}
          animate={{ 
            y: particle.y - 100,
            scale: [0, 1, 0],
            opacity: [1, 1, 0],
          }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}
