import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { LogOut, User, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DashboardProps {
  username: string;
  onLogout: () => void;
}

export function Dashboard({ username, onLogout }: DashboardProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotateY: 180 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ perspective: 1000 }}
        className="w-full max-w-lg"
      >
        <Card className="relative overflow-hidden bg-black/30 backdrop-blur-xl border-white/20 shadow-2xl">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-green-500/20 to-teal-500/20"
            animate={{
              background: [
                'linear-gradient(45deg, rgba(16, 185, 129, 0.2), rgba(34, 197, 94, 0.2), rgba(20, 184, 166, 0.2))',
                'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(20, 184, 166, 0.2), rgba(16, 185, 129, 0.2))',
                'linear-gradient(225deg, rgba(20, 184, 166, 0.2), rgba(16, 185, 129, 0.2), rgba(34, 197, 94, 0.2))',
                'linear-gradient(315deg, rgba(16, 185, 129, 0.2), rgba(20, 184, 166, 0.2), rgba(34, 197, 94, 0.2))',
              ]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative z-10 p-8 text-center">
            <motion.button
              onClick={onLogout}
              className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors"
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
            >
              <LogOut className="w-5 h-5" />
            </motion.button>

            <motion.div
              initial={{ scale: 0, rotateY: 180 }}
              animate={{ scale: 1, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="relative mx-auto mb-6"
            >
              <motion.div
                className="relative w-24 h-24 mx-auto"
                animate={{ 
                  rotateY: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotateY: { duration: 15, repeat: Infinity, ease: "linear" },
                  scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.div
                  className="absolute -inset-1 rounded-full"
                  style={{
                    background: 'conic-gradient(from 0deg, rgba(16, 185, 129, 0.8), rgba(34, 197, 94, 0.8), rgba(20, 184, 166, 0.8), rgba(16, 185, 129, 0.8))'
                  }}
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                />
                
                <motion.div
                  className="relative w-24 h-24 rounded-full overflow-hidden border-3 border-white/40 shadow-xl"
                  whileHover={{ scale: 1.1 }}
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1615843423179-bea071facf96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwYXZhdGFyJTIwcHJvZmlsZSUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzU2NDY0MjMxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="User Profile"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mb-8"
            >
              <motion.div className="flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-emerald-400 mr-2" />
                <motion.h1 
                  className="text-3xl font-bold text-white"
                  animate={{ 
                    textShadow: [
                      '0 0 20px rgba(255,255,255,0.8)',
                      '0 0 30px rgba(16,185,129,0.8)',
                      '0 0 20px rgba(255,255,255,0.8)'
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  خوش آمدید!
                </motion.h1>
                <Sparkles className="w-6 h-6 text-emerald-400 ml-2" />
              </motion.div>
              
              <motion.div className="flex items-center justify-center mb-3">
                <User className="w-5 h-5 text-white/70 mr-2" />
                <p className="text-xl text-white font-medium">{username}</p>
              </motion.div>
              
              <motion.p 
                className="text-white/70"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
              >
                به داشبورد سه‌بعدی خود خوش آمدید
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
            >
              {[
                { title: 'وضعیت', value: 'آنلاین', color: 'from-green-400 to-emerald-500' },
                { title: 'امتیاز', value: '1,247', color: 'from-blue-400 to-cyan-500' },
                { title: 'سطح', value: 'طلایی', color: 'from-yellow-400 to-orange-500' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="relative p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20"
                  whileHover={{ scale: 1.05, rotateY: 10 }}
                  transition={{ duration: 0.3 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-20 rounded-lg`}
                    animate={{ opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 2 + index, repeat: Infinity }}
                  />
                  <div className="relative">
                    <p className="text-white/70 text-sm">{item.title}</p>
                    <p className="text-white font-bold">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="space-y-3"
            >
              <motion.div
                whileHover={{ scale: 1.02, rotateX: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  className="w-full bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white border-0 py-3 relative overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  />
                  <span className="relative">شروع تجربه جدید</span>
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, rotateX: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  variant="outline"
                  className="w-full bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 py-3"
                >
                  تنظیمات پروفایل
                </Button>
              </motion.div>
            </motion.div>
          </div>

          <div className="absolute inset-0 pointer-events-none">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-emerald-400/60 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -40, 0],
                  opacity: [0.2, 0.8, 0.2],
                  scale: [0.5, 1.5, 0.5],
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

          <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
            <motion.circle
              cx="50%"
              cy="50%"
              r="100"
              stroke="rgba(16, 185, 129, 0.6)"
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0, rotate: 0 }}
              animate={{ 
                pathLength: [0, 1, 0],
                rotate: 360
              }}
              transition={{
                pathLength: { duration: 4, repeat: Infinity },
                rotate: { duration: 20, repeat: Infinity, ease: "linear" }
              }}
            />
          </svg>
        </Card>
      </motion.div>
    </div>
  );
}