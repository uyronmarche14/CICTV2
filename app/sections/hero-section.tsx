'use client';
import { ChevronDown } from "lucide-react"
import { contentData } from "@/app/data/content";
import { motion } from "framer-motion";

const HeroSection = () => {
  const { hero } = contentData;

  // Animation variants for scroll-triggered animations
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const fadeUpDelayedVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        delay: 0.2,
        ease: "easeOut"
      }
    }
  };

  const scaleInVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.8,
        delay: 0.4,
        ease: "easeOut"
      }
    }
  };

  const slideInLeftVariants = {
    hidden: { opacity: 0, x: -100 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.8,
        delay: 0.3,
        ease: "easeOut"
      }
    }
  };

  const slideInRightVariants = {
    hidden: { opacity: 0, x: 100 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.8,
        delay: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
    >
    
      <div className="relative w-full max-w-[90vw] sm:max-w-[85vw] md:max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16 lg:py-20">
        <div className="flex flex-col items-center justify-center">
          {/* Text content */}
          <div className="w-full flex flex-col items-center justify-center text-center">
            {/* Pagbati text */}
            <motion.h1
              className="font-bold text-white text-center w-full"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {hero.title}
            </motion.h1>
            
            {/* TECHSKOLARS text - Ultra responsive and massive */}
            <motion.h1
              className="text-center font-black text-[var(--color-primary)] leading-[0.8] mb-2 md:mb-4 tracking-tighter w-full"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 12vw, 8rem)',
                fontWeight: '900'
              }}
              variants={scaleInVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ 
                scale: 1.05,
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              {hero.title2}
            </motion.h1>
            
            {/* ng TAGUIG section - Massive TAGUIG */}
            <div className="flex flex-col sm:flex-row items-start justify-center w-full gap- sm:gap-2">
              <motion.h1
                className="text-center font-black text-white"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(3rem, 10vw, 5rem)',
                  fontWeight: '900',
                  lineHeight: '0.8'
                }}
                variants={slideInLeftVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                ng
              </motion.h1>
              <motion.h1
                className="text-center font-black text-[var(--color-primary)] leading-[0.8] tracking-tighter"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(3rem, 15vw, 14rem)',
                  fontWeight: '900'
                }}
                variants={slideInRightVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ 
                  scale: 1.02,
                  rotate: [0, -1, 1, 0],
                  transition: { 
                    scale: { type: "spring", stiffness: 300 },
                    rotate: { duration: 0.5 }
                  }
                }}
              >
                {hero.title3}
              </motion.h1>
            </div>
            
            {/* Tara text */}
            <motion.div
              className="mt-8 md:mt-12 lg:mt-16 flex flex-col items-center justify-center gap-2 md:gap-3"
              variants={fadeUpDelayedVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.p
                className="text-white font-medium"
                style={{ fontSize: 'clamp(1rem, 3vw, 1.5rem)' }}
                whileHover={{ 
                  scale: 1.1,
                  color: "var(--color-primary)",
                  transition: { type: "spring", stiffness: 400 }
                }}
              >
                Tara na!
              </motion.p>
              <motion.div
                animate={{
                  y: [0, 10, 0],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                whileHover={{
                  scale: 1.2,
                  transition: { type: "spring", stiffness: 400 }
                }}
              >
                <ChevronDown
                  className="w-5 h-5 md:w-6 md:h-6 lg:w-8 lg:h-8"
                  color="var(--color-primary)"
                  strokeWidth={2}
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;