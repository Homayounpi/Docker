import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { ArrowLeft, Home } from "lucide-react";

interface LiquidRegistrationFormProps {
  onBack: () => void;
}

export function LiquidRegistrationForm({
  onBack,
}: LiquidRegistrationFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const savedUsers = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]",
    );
    const newUser = {
      username,
      password,
      registeredAt: new Date().toISOString(),
    };
    savedUsers.push(newUser);
    localStorage.setItem(
      "registeredUsers",
      JSON.stringify(savedUsers),
    );

    setIsComplete(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsComplete(false);
      setUsername("");
      setPassword("");
    }, 3000);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50, rotateX: -15 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ perspective: 1000 }}
        className="w-full max-w-md"
      >
        <Card className="relative overflow-hidden bg-black/30 backdrop-blur-xl border-white/20 shadow-2xl">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20"
            animate={{
              background: [
                "linear-gradient(45deg, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2), rgba(236, 72, 153, 0.2))",
                "linear-gradient(135deg, rgba(147, 51, 234, 0.2), rgba(236, 72, 153, 0.2), rgba(59, 130, 246, 0.2))",
                "linear-gradient(225deg, rgba(236, 72, 153, 0.2), rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2))",
                "linear-gradient(315deg, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.2), rgba(236, 72, 153, 0.2))",
              ],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <AnimatePresence>
            {isSubmitting && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 20, opacity: [0, 0.8, 0] }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-radial from-blue-500/40 via-purple-500/40 to-transparent rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, rgba(147, 51, 234, 0.4) 50%, transparent 70%)",
                }}
              />
            )}
          </AnimatePresence>

          <div className="relative z-10 p-8">
            <div className="absolute top-4 left-4 flex gap-2">
              {/* دکمه بازگشت ساده */}
              <motion.button
                onClick={onBack}
                className="p-2 text-white/70 hover:text-white transition-colors bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
                whileHover={{ scale: 1.1, x: -5, rotateY: 15 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                <ArrowLeft className="w-5 h-5" />
              </motion.button>

              <motion.button
                onClick={onBack}
                className="group relative p-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/40 hover:to-blue-500/40 text-white backdrop-blur-sm rounded-full border border-white/30 shadow-lg overflow-hidden"
                whileHover={{
                  scale: 1.05,
                  rotateY: 10,
                  boxShadow: "0 0 30px rgba(6, 182, 212, 0.4)",
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -20, rotateX: -45 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  delay: 0.2,
                  duration: 0.8,
                  ease: "easeOut",
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-400/30 via-blue-400/30 to-purple-400/30 rounded-full"
                  animate={{
                    background: [
                      "linear-gradient(45deg, rgba(6, 182, 212, 0.3), rgba(59, 130, 246, 0.3), rgba(147, 51, 234, 0.3))",
                      "linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(147, 51, 234, 0.3), rgba(6, 182, 212, 0.3))",
                      "linear-gradient(225deg, rgba(147, 51, 234, 0.3), rgba(6, 182, 212, 0.3), rgba(59, 130, 246, 0.3))",
                      "linear-gradient(315deg, rgba(6, 182, 212, 0.3), rgba(147, 51, 234, 0.3), rgba(59, 130, 246, 0.3))",
                    ],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                <motion.div
                  className="absolute inset-0 bg-gradient-radial from-white/20 via-transparent to-transparent rounded-full"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{
                    scale: [0, 1.5, 0],
                    opacity: [0, 0.6, 0],
                  }}
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                  }}
                />

                <motion.div
                  className="relative z-10"
                  animate={{ rotateY: [0, 360] }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <Home className="w-5 h-5" />
                </motion.div>

                <motion.div
                  className="absolute inset-0 border-2 border-cyan-400/50 rounded-full"
                  animate={{
                    rotate: [0, 360],
                    borderColor: [
                      "rgba(6, 182, 212, 0.5)",
                      "rgba(59, 130, 246, 0.5)",
                      "rgba(147, 51, 234, 0.5)",
                      "rgba(6, 182, 212, 0.5)",
                    ],
                  }}
                  transition={{
                    rotate: {
                      duration: 6,
                      repeat: Infinity,
                      ease: "linear",
                    },
                    borderColor: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                />

                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-cyan-400/80 rounded-full"
                    style={{
                      left: `${50 + Math.cos((i * Math.PI) / 2) * 25}px`,
                      top: `${50 + Math.sin((i * Math.PI) / 2) * 25}px`,
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 2 + i * 0.3,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeInOut",
                    }}
                  />
                ))}

                <motion.div
                  className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-sm px-2 py-1 rounded backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  initial={{ y: 10 }}
                  whileHover={{ y: 0 }}
                >
                </motion.div>
              </motion.button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-center mb-8 mt-4"
            >
              <h1 className="text-3xl font-bold text-white mb-2">
                عضویت
              </h1>
              <p className="text-white/70 not-italic no-underline font-normal">
                به جمع ما بپیوندید
              </p>
            </motion.div>

            <AnimatePresence mode="wait">
              {!isComplete ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 1 }}
                  exit={{
                    opacity: 0,
                    scale: 0.8,
                    filter: "blur(10px)",
                    transition: {
                      duration: 0.8,
                      ease: "easeInOut",
                    },
                  }}
                >
                  <motion.div
                    initial={{
                      opacity: 0,
                      x: -30,
                      rotateY: -10,
                    }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="space-y-2"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <Label
                      htmlFor="username"
                      className="text-white"
                    >
                      نام کاربری
                    </Label>
                    <motion.div
                      whileFocus={{ scale: 1.02, rotateX: 2 }}
                      className="relative"
                    >
                      <Input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) =>
                          setUsername(e.target.value)
                        }
                        className="bg-white/10 border-white/30 text-white placeholder:text-white/50 backdrop-blur-sm"
                        placeholder="نام کاربری خود را وارد کنید"
                        required
                      />
                      <motion.div
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 -z-10"
                        animate={{
                          opacity: username
                            ? [0.3, 0.6, 0.3]
                            : 0,
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                      />
                    </motion.div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 30, rotateY: 10 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                    className="space-y-2"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <Label
                      htmlFor="password"
                      className="text-white"
                    >
                      رمز عبور
                    </Label>
                    <motion.div
                      whileFocus={{ scale: 1.02, rotateX: 2 }}
                      className="relative"
                    >
                      <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) =>
                          setPassword(e.target.value)
                        }
                        className="bg-white/10 border-white/30 text-white placeholder:text-white/50 backdrop-blur-sm"
                        placeholder="رمز عبور خود را وارد کنید"
                        required
                      />
                      <motion.div
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 -z-10"
                        animate={{
                          opacity: password
                            ? [0.3, 0.6, 0.3]
                            : 0,
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: 0.5,
                        }}
                      />
                    </motion.div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.9, duration: 0.6 }}
                    className="space-y-4"
                  >
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-0 py-3 relative overflow-hidden"
                    >
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "100%" }}
                        transition={{
                          duration: 0.8,
                          ease: "easeInOut",
                        }}
                      />
                      <motion.span
                        animate={
                          isSubmitting
                            ? { scale: [1, 1.1, 1] }
                            : {}
                        }
                        transition={{
                          duration: 0.5,
                          repeat: isSubmitting ? Infinity : 0,
                        }}
                      >
                        {isSubmitting
                          ? "در حال ثبت نام..."
                          : "ثبت نام"}
                      </motion.span>
                    </Button>

                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.1, duration: 0.6 }}
                      whileHover={{ scale: 1.02, rotateX: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="button"
                        onClick={onBack}
                        variant="outline"
                        className="w-full bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 py-3 relative overflow-hidden backdrop-blur-sm group"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20"
                          initial={{ scale: 0, opacity: 0 }}
                          whileHover={{ scale: 1, opacity: 1 }}
                          transition={{
                            duration: 0.4,
                            ease: "easeOut",
                          }}
                        />

                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "100%" }}
                          transition={{
                            duration: 0.6,
                            ease: "easeInOut",
                          }}
                        />

                        <span className="relative flex items-center justify-center gap-2">
                          <motion.div
                            animate={{ x: [0, -5, 0] }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          >
                            <ArrowLeft className="w-4 h-4" />
                          </motion.div>
                          <motion.span
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.2 }}
                          >
                            بازگشت به صفحه اصلی
                          </motion.span>
                          <motion.div
                            animate={{ rotateY: [0, 360] }}
                            transition={{
                              duration: 4,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            className="opacity-70"
                          >
                            <Home className="w-4 h-4" />
                          </motion.div>
                        </span>

                        {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-cyan-400/60 rounded-full opacity-0 group-hover:opacity-100"
                            style={{
                              left: `${20 + i * 30}%`,
                              top: "50%",
                            }}
                            animate={{
                              y: [0, -10, 0],
                              scale: [0.5, 1, 0.5],
                            }}
                            transition={{
                              duration: 2 + i * 0.3,
                              repeat: Infinity,
                              delay: i * 0.2,
                              ease: "easeInOut",
                            }}
                          />
                        ))}
                      </Button>
                    </motion.div>
                  </motion.div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{
                    opacity: 0,
                    scale: 0,
                    rotateY: 180,
                  }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="text-center space-y-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-20 h-20 mx-auto bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center"
                  >
                    <motion.svg
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="w-10 h-10 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <motion.path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </motion.svg>
                  </motion.div>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="text-2xl font-bold text-white"
                  >
                    ثبت نام موفق!
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.6 }}
                    className="text-white/70"
                  >
                    خوش آمدید، {username}!
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white/30 rounded-full"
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