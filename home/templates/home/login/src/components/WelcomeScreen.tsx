import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface WelcomeScreenProps {
  onShowLogin: () => void;
  onShowRegister: () => void;
}

export function WelcomeScreen({
  onShowLogin,
  onShowRegister,
}: WelcomeScreenProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50, rotateX: -15 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ perspective: 1000 }}
        className="w-full max-w-md"
      >
        <Card className="relative overflow-hidden bg-black/30 backdrop-blur-xl border-white/20 shadow-2xl">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20"
            animate={{
              background: [
                "linear-gradient(45deg, rgba(6, 182, 212, 0.2), rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2))",
                "linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2), rgba(6, 182, 212, 0.2))",
                "linear-gradient(225deg, rgba(147, 51, 234, 0.2), rgba(6, 182, 212, 0.2), rgba(59, 130, 246, 0.2))",
                "linear-gradient(315deg, rgba(6, 182, 212, 0.2), rgba(147, 51, 234, 0.2), rgba(59, 130, 246, 0.2))",
              ],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="relative z-10 p-8 text-center">
            <motion.div
              initial={{ scale: 0, rotateY: 180 }}
              animate={{ scale: 1, rotateY: 0 }}
              transition={{
                duration: 1,
                delay: 0.3,
                ease: "easeOut",
              }}
              className="relative mx-auto mb-8"
            >
              <motion.div
                className="relative w-32 h-32 mx-auto"
                animate={{
                  rotateY: [0, 360],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  rotateY: {
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  },
                  scale: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div
                  className="absolute -inset-2 rounded-full"
                  style={{
                    background:
                      "conic-gradient(from 0deg, rgba(6, 182, 212, 0.6), rgba(59, 130, 246, 0.6), rgba(147, 51, 234, 0.6), rgba(236, 72, 153, 0.6), rgba(6, 182, 212, 0.6))",
                  }}
                  animate={{ rotate: [0, 360] }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <motion.div
                  className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl"
                  whileHover={{ scale: 1.1, rotateY: 15 }}
                  transition={{ duration: 0.3 }}
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1615843423179-bea071facf96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwYXZhdGFyJTIwcHJvZmlsZSUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzU2NDY0MjMxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="User Avatar"
                    className="w-full h-full object-cover"
                  />

                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent"
                    animate={{
                      opacity: [0.3, 0.7, 0.3],
                      background: [
                        "linear-gradient(45deg, rgba(255,255,255,0.3), transparent, transparent)",
                        "linear-gradient(135deg, transparent, rgba(255,255,255,0.3), transparent)",
                        "linear-gradient(225deg, transparent, transparent, rgba(255,255,255,0.3))",
                        "linear-gradient(315deg, rgba(255,255,255,0.3), transparent, transparent)",
                      ],
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>

                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-cyan-400/60 rounded-full"
                    style={{
                      left: `${50 + Math.cos((i * Math.PI) / 4) * 80}px`,
                      top: `${50 + Math.sin((i * Math.PI) / 4) * 80}px`,
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 3 + i * 0.2,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mb-8"
            >
              <motion.h1
                className="text-3xl font-bold text-white mb-3 text-glow"
                animate={{
                  textShadow: [
                    "0 0 20px rgba(255,255,255,0.8)",
                    "0 0 30px rgba(6,182,212,0.8)",
                    "0 0 20px rgba(255,255,255,0.8)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                خوش آمدید
              </motion.h1>
              <motion.p
                className="text-white/80"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                وارد شوید
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="space-y-4"
            >
              <motion.div
                whileHover={{ scale: 1.02, rotateX: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  onClick={onShowLogin}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white border-0 py-3 relative overflow-hidden shadow-lg"
                >
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{
                      duration: 0.6,
                      ease: "easeInOut",
                    }}
                  />
                  <span className="relative">ورود</span>
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, rotateX: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  onClick={onShowRegister}
                  variant="outline"
                  className="w-full bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 py-3 relative overflow-hidden backdrop-blur-sm"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{
                      duration: 0.4,
                      ease: "easeOut",
                    }}
                  />
                  <span className="relative">ثبت نام</span>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          <div className="absolute inset-0 pointer-events-none">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white/40 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.2, 0.8, 0.2],
                  scale: [0.5, 1.2, 0.5],
                }}
                transition={{
                  duration: 4 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
            <motion.path
              d="M 0 50 Q 150 20 300 50 T 600 50"
              stroke="url(#gradient)"
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0, 1, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <defs>
              <linearGradient
                id="gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop
                  offset="0%"
                  stopColor="rgba(6, 182, 212, 0.8)"
                />
                <stop
                  offset="50%"
                  stopColor="rgba(59, 130, 246, 0.8)"
                />
                <stop
                  offset="100%"
                  stopColor="rgba(147, 51, 234, 0.8)"
                />
              </linearGradient>
            </defs>
          </svg>
        </Card>
      </motion.div>
    </div>
  );
}