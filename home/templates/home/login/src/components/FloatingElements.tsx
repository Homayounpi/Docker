import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function FloatingElements() {
  const [elements, setElements] = useState<Array<{
    id: number;
    x: number;
    y: number;
    size: number;
    delay: number;
    duration: number;
    color: string;
  }>>([]);

  useEffect(() => {
    const newElements = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 60 + 20,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 15,
      color: `hsl(${220 + Math.random() * 80}, 70%, ${50 + Math.random() * 30}%)`
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute rounded-full opacity-20"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            width: element.size,
            height: element.size,
            background: `radial-gradient(circle, ${element.color}40, transparent)`,
            filter: 'blur(15px)',
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.sin(element.id) * 50, 0],
            scale: [0.5, 1.2, 0.5],
            rotate: [0, 360],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: element.duration,
            repeat: Infinity,
            delay: element.delay,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`sphere-${i}`}
          className="absolute"
          style={{
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 2) * 60}%`,
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            rotateX: [0, 360],
            rotateY: [0, 360],
            z: [0, 100, 0],
          }}
          transition={{
            duration: 20 + i * 2,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div
            className="w-16 h-16 rounded-full opacity-30"
            style={{
              background: `linear-gradient(135deg, 
                hsl(${200 + i * 30}, 70%, 60%) 0%, 
                hsl(${220 + i * 30}, 80%, 40%) 50%, 
                hsl(${240 + i * 30}, 60%, 30%) 100%)`,
              boxShadow: `
                0 0 20px hsl(${200 + i * 30}, 70%, 60%)40,
                inset -5px -5px 10px rgba(0,0,0,0.5),
                inset 5px 5px 10px rgba(255,255,255,0.2)
              `,
            }}
          />
        </motion.div>
      ))}

      <svg className="absolute inset-0 w-full h-full opacity-20">
        {[...Array(4)].map((_, i) => (
          <motion.path
            key={`line-${i}`}
            d={`M ${50 + i * 100} 0 Q ${150 + i * 100} 400 ${250 + i * 100} 800`}
            stroke={`hsl(${240 + i * 20}, 70%, 60%)`}
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: [0, 1, 0], 
              opacity: [0, 0.6, 0] 
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              delay: i * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
    </div>
  );
}