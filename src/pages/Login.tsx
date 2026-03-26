import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Mail, Lock, ArrowRight, Github, Chrome, Loader2, Sparkles, User, LogIn } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setLoading(false);
        navigate("/marketplace");
    };

    return (
        <div className="min-h-screen relative overflow-hidden bg-background flex items-center justify-center p-6 sm:p-10">
            {/* Background Orbs */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 -left-20 w-[40rem] h-[40rem] bg-primary/20 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-0 -right-20 w-[40rem] h-[40rem] bg-accent/20 rounded-full blur-[100px] animate-pulse" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-lg relative z-10"
            >
                <div className="bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[2.5rem] shadow-2xl p-8 sm:p-12 overflow-hidden flex flex-col items-center">

                    <Link to="/" className="mb-10 flex flex-col items-center gap-4 group">
                        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/30 group-hover:rotate-12 transition-transform duration-500">
                            <ShieldCheck className="w-10 h-10" />
                        </div>
                        <div className="text-center">
                            <h1 className="text-3xl font-display font-bold tracking-tight">Digital Draft</h1>
                            <p className="text-sm text-muted-foreground font-body mt-1">Digital Draft</p>
                        </div>
                    </Link>

                    <div className="w-full">
                        <div className="flex bg-secondary/50 p-1.5 rounded-2xl mb-10 w-full relative">
                            <div
                                className={`absolute top-1.5 bottom-1.5 w-[calc(50%-0.375rem)] bg-card border border-border rounded-xl shadow-sm transition-all duration-300 ease-out z-0`}
                                style={{ transform: isLogin ? 'translateX(0)' : 'translateX(100%)' }}
                            />
                            <button
                                onClick={() => setIsLogin(true)}
                                className={`flex-1 py-3 text-sm font-bold transition-colors relative z-10 ${isLogin ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                            >
                                Sign In
                            </button>
                            <button
                                onClick={() => setIsLogin(false)}
                                className={`flex-1 py-3 text-sm font-bold transition-colors relative z-10 ${!isLogin ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                            >
                                Join Now
                            </button>
                        </div>

                        <form onSubmit={handleAuth} className="space-y-6">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={isLogin ? 'login' : 'signup'}
                                    initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="space-y-6"
                                >
                                    {!isLogin && (
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold pl-1">Full Name</label>
                                            <div className="relative group">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                                <input
                                                    type="text"
                                                    placeholder="What should we call you?"
                                                    className="w-full h-16 pl-12 pr-4 bg-secondary/30 border border-border/50 rounded-2xl focus:bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                                                    required={!isLogin}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold pl-1">Email Address</label>
                                        <div className="relative group">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                            <input
                                                type="email"
                                                placeholder="you@awesome-creator.com"
                                                className="w-full h-16 pl-12 pr-4 bg-secondary/30 border border-border/50 rounded-2xl focus:bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center pl-1">
                                            <label className="text-sm font-semibold">Password</label>
                                            {isLogin && (
                                                <a href="#" className="text-xs text-primary hover:underline font-bold">Forgot password?</a>
                                            )}
                                        </div>
                                        <div className="relative group">
                                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                            <input
                                                type="password"
                                                placeholder="••••••••"
                                                className="w-full h-16 pl-12 pr-4 bg-secondary/30 border border-border/50 rounded-2xl focus:bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                                                required
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full h-16 bg-primary text-primary-foreground font-bold rounded-2xl shadow-xl shadow-primary/25 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:scale-100 group overflow-hidden relative"
                            >
                                {loading ? (
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                ) : (
                                    <>
                                        <span className="relative z-10">{isLogin ? "Welcome Back" : "Get Started Free"}</span>
                                        <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                                        {!isLogin && <Sparkles className="w-5 h-5 absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity" />}
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="relative my-10 py-2">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-border/50" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
                                <span className="bg-transparent px-6 text-muted-foreground backdrop-blur-xl">Or continue with</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button className="flex h-14 items-center justify-center gap-3 border border-border/50 rounded-2xl bg-secondary/20 hover:bg-secondary/40 transition-colors font-semibold">
                                <Github className="w-5 h-5" />
                                GitHub
                            </button>
                            <button className="flex h-14 items-center justify-center gap-3 border border-border/50 rounded-2xl bg-secondary/20 hover:bg-secondary/40 transition-colors font-semibold">
                                <Chrome className="w-5 h-5 text-red-500" />
                                Google
                            </button>
                        </div>

                        <p className="mt-10 text-center text-sm text-muted-foreground leading-relaxed">
                            {isLogin ? (
                                "New here? Join 10,000+ creators and keep all your earnings."
                            ) : (
                                <>
                                    By joining, you agree to our
                                    <a href="#" className="text-primary hover:underline px-1 font-bold">Terms</a>
                                    and
                                    <a href="#" className="text-primary hover:underline px-1 font-bold">Privacy Policy</a>
                                </>
                            )}
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
