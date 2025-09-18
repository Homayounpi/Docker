import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { ArrowLeft } from 'lucide-react';

interface LoginFormProps {
  onBack: () => void;
  onLoginSuccess: (username: string) => void;
}

export function LoginForm({ onBack, onLoginSuccess }: LoginFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const savedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const user = savedUsers.find((u: any) => u.username === username && u.password === password);
    
    if (user) {
      onLoginSuccess(username);
    } else {
      setError('نام کاربری یا رمز عبور اشتباه است');
    }
    
    setIsSubmitting(false);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, x: -50, rotateY: -15 }}
        animate={{ opacity: 1, x: 0, rotateY: 0 }}
        exit={{ opacity: 0, x: 50, rotateY: 15 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ perspective: 1000 }}
        className="w-full max-w-md"
      >
        <Card className="relative overflow-hidden bg-black/30 backdrop-blur-xl border-white/20 shadow-2xl">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-green-500/20 via-cyan-500/20 to-blue-500/20"
            animate={{
              background: [
                'linear-gradient(45deg, rgba(34, 197, 94, 0.2), rgba(6, 182, 212, 0.2), rgba(59, 130, 246, 0.2))',
                'linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(59, 130, 246, 0.2), rgba(34, 197, 94, 0.2))',
                'linear-gradient(225deg, rgba(59, 130, 246, 0.2), rgba(34, 197, 94, 0.2), rgba(6, 182, 212, 0.2))',
                'linear-gradient(315deg, rgba(34, 197, 94, 0.2), rgba(59, 130, 246, 0.2), rgba(6, 182, 212, 0.2))',
              ]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          
          <AnimatePresence>
            {isSubmitting && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 15, opacity: [0, 0.6, 0] }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(34, 197, 94, 0.4) 0%, rgba(6, 182, 212, 0.3) 50%, transparent 70%)'
                }}
              />
            )}
          </AnimatePresence>

          <div className="relative z-10 p-8">
            <motion.button
              onClick={onBack}
              className="absolute top-4 left-4 p-2 text-white/70 hover:text-white transition-colors"
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowLeft className="w-6 h-6" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-center mb-8 mt-4"
            >
              <h1 className="text-3xl font-bold text-white mb-2">ورود</h1>
              <p className="text-white/70">به حساب کاربری خود وارد شوید</p>
            </motion.div>

            <motion.form
              onSubmit={handleSubmit}
              className="space-y-6"
              initial={{ opacity: 1 }}
            >
              <motion.div
                initial={{ opacity: 0, x: -30, rotateY: -10 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="space-y-2"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Label htmlFor="username" className="text-white">نام کاربری</Label>
                <motion.div
                  whileFocus={{ scale: 1.02, rotateX: 2 }}
                  className="relative"
                >
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-white/50 backdrop-blur-sm"
                    placeholder="نام کاربری خود را وارد کنید"
                    required
                  />
                  <motion.div
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-green-500/20 to-cyan-500/20 -z-10"
                    animate={{
                      opacity: username ? [0.3, 0.6, 0.3] : 0,
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30, rotateY: 10 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="space-y-2"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Label htmlFor="password" className="text-white">رمز عبور</Label>
                <motion.div
                  whileFocus={{ scale: 1.02, rotateX: 2 }}
                  className="relative"
                >
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-white/50 backdrop-blur-sm"
                    placeholder="رمز عبور خود را وارد کنید"
                    required
                  />
                  <motion.div
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 -z-10"
                    animate={{
                      opacity: password ? [0.3, 0.6, 0.3] : 0,
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  />
                </motion.div>
              </motion.div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-200 text-center backdrop-blur-sm"
                >
                  {error}
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
              >
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-white border-0 py-3 relative overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  />
                  <motion.span
                    animate={isSubmitting ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 0.5, repeat: isSubmitting ? Infinity : 0 }}
                  >
                    {isSubmitting ? 'در حال ورود...' : 'ورود'}
                  </motion.span>
                </Button>
              </motion.div>
            </motion.form>
          </div>

          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-green-300/40 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.3, 0.8, 0.3],
                  scale: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}