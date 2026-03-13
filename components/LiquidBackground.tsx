'use client'

import { motion } from 'framer-motion'

export function LiquidBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-zinc-950 pointer-events-none">
      <motion.div
        animate={{
          x: ['0%', '20%', '-10%', '0%'],
          y: ['0%', '-20%', '10%', '0%'],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[120px] opacity-40 bg-[#3f3f46]"
      />
      
      <motion.div
        animate={{
          x: ['0%', '-30%', '10%', '0%'],
          y: ['0%', '10%', '-20%', '0%'],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
          delay: 2,
        }}
        className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] rounded-full blur-[120px] opacity-30 bg-[#18181b]"
      />

      <motion.div
        animate={{
          x: ['0%', '15%', '-15%', '0%'],
          y: ['0%', '20%', '-10%', '0%'],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
          delay: 5,
        }}
        className="absolute flex items-center justify-center top-[20%] left-[20%] w-[50%] h-[50%] rounded-full blur-[140px] opacity-20 bg-blue-900/40"
      />
    </div>
  )
}
