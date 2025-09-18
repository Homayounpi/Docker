import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LiquidBackground } from './components/LiquidBackground';
import { LiquidRegistrationForm } from './components/LiquidRegistrationForm';
import { LoginForm } from './components/LoginForm';
import { WelcomeScreen } from './components/WelcomeScreen';
import { Dashboard } from './components/Dashboard';
import { FloatingElements } from './components/FloatingElements';

type AppState = 'welcome' | 'login' | 'register' | 'dashboard';

export default function App() {
  const [currentState, setCurrentState] = useState<AppState>('welcome');
  const [currentUser, setCurrentUser] = useState<string>('');

  const handleShowLogin = () => setCurrentState('login');
  const handleShowRegister = () => setCurrentState('register');
  const handleBackToWelcome = () => setCurrentState('welcome');
  
  const handleLoginSuccess = (username: string) => {
    setCurrentUser(username);
    setCurrentState('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser('');
    setCurrentState('welcome');
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <LiquidBackground />
      
      <FloatingElements />
      
      <motion.div
        className="fixed inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20 pointer-events-none"
        animate={{
          background: [
            'linear-gradient(45deg, rgba(30, 58, 138, 0.2), rgba(88, 28, 135, 0.2), rgba(157, 23, 77, 0.2))',
            'linear-gradient(135deg, rgba(88, 28, 135, 0.2), rgba(157, 23, 77, 0.2), rgba(30, 58, 138, 0.2))',
            'linear-gradient(225deg, rgba(157, 23, 77, 0.2), rgba(30, 58, 138, 0.2), rgba(88, 28, 135, 0.2))',
            'linear-gradient(315deg, rgba(30, 58, 138, 0.2), rgba(88, 28, 135, 0.2), rgba(157, 23, 77, 0.2))',
          ]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
              y: [0, -100],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="relative z-20"
      >
        <AnimatePresence mode="wait">
          {currentState === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, rotateX: -15 }}
              animate={{ opacity: 1, rotateX: 0 }}
              exit={{ opacity: 0, rotateX: 15 }}
              transition={{ duration: 0.8 }}
            >
              <WelcomeScreen 
                onShowLogin={handleShowLogin}
                onShowRegister={handleShowRegister}
              />
            </motion.div>
          )}

          {currentState === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.8 }}
            >
              <LoginForm 
                onBack={handleBackToWelcome}
                onLoginSuccess={handleLoginSuccess}
              />
            </motion.div>
          )}

          {currentState === 'register' && (
            <motion.div
              key="register"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.8 }}
            >
              <LiquidRegistrationForm onBack={handleBackToWelcome} />
            </motion.div>
          )}

          {currentState === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotateY: -90 }}
              transition={{ duration: 1 }}
            >
              <Dashboard 
                username={currentUser}
                onLogout={handleLogout}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      
      <motion.div
        className="fixed top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.6, 0.3],
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="fixed bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full filter blur-3xl pointer-events-none"
        animate={{
          scale: [1.2, 0.8, 1.2],
          opacity: [0.4, 0.7, 0.4],
          x: [0, -80, 0],
          y: [0, 80, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
      />
    </div>
  );
}