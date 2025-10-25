import React, { useState, useEffect, useRef } from "react";
import {
  GraduationCap,
  Moon,
  Sun,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
} from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../api/axiosInstance";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  // ────── UI STATE ──────
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const canvasRef = useRef(null);

  // ────── FORM STATE ──────
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [globalError, setGlobalError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  // ────── THEME TOGGLE ──────
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    setIsDarkMode(saved === "dark" || (!saved && prefersDark));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((v) => !v);
  const togglePassword = () => setShowPassword((v) => !v);

  // ────── FORM VALIDATION ──────
  const validate = () => {
    const errs = {};

    if (!email) {
      errs.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = "Invalid email address";
    }

    if (!password) {
      errs.password = "Password is required";
    } else if (password.length < 6) {
      errs.password = "Password must be at least 6 characters";
    }

    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // ────── HANDLE SUBMIT ──────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setGlobalError("");
    setFieldErrors({});

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await api.post("/auth/login", { email, password });

      const token =
        res.data.token ||
        res.data.accessToken ||
        res.data.jwt ||
        res.data?.data?.token ||
        null;

      if (token) {
        login(token);
        navigate("/sidebar");
      } else {
        setGlobalError("Unexpected response: Token not found.");
      }
    } catch (err) {
      console.error("Login error:", err.response || err);
      setGlobalError(
        err.response?.data?.message ||
          "Invalid credentials. Please check your email or password."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // ────── PARTICLE ANIMATION ──────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let particles = [];
    let rafId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 1.5 - 0.75;
        this.speedY = Math.random() * 1.5 - 0.75;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.fillStyle = isDarkMode ? "rgba(255,255,255,.15)" : "rgba(0,0,0,.1)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < 80; i++) particles.push(new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      rafId = requestAnimationFrame(animate);
    };
    animate();

    const mouse = { x: 0, y: 0 };
    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    document.addEventListener("mousemove", onMove);

    const interval = setInterval(() => {
      particles.forEach((p) => {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 100) {
          p.speedX += dx * 0.00005;
          p.speedY += dy * 0.00005;
        }
      });
    }, 16);

    return () => {
      window.removeEventListener("resize", resize);
      document.removeEventListener("mousemove", onMove);
      clearInterval(interval);
      cancelAnimationFrame(rafId);
    };
  }, [isDarkMode]);

  // ────── RENDER ──────
  return (
    <>
      {/* CANVAS PARTICLES */}
      <canvas ref={canvasRef} className="fixed inset-0 -z-10" />

      {/* GRADIENT BACKGROUND */}
      <div className="gradient-bg fixed inset-0 -z-20 animate-gradient bg-[linear-gradient(135deg,_#10b981,_#059669,_#0891b2,_#0ea5e9)] bg-[400%_400%] opacity-70" />

      {/* THEME TOGGLE */}
      <div
        className="theme-toggle absolute top-[1.2rem] right-[1.2rem] z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/10 text-[1.2rem] backdrop-blur-[10px] transition-colors duration-300 dark:bg-white/10 max-[480px]:top-4 max-[480px]:right-4 max-[480px]:h-10 max-[480px]:w-10 max-[480px]:text-[1.1rem]"
        onClick={toggleTheme}
      >
        {isDarkMode ? (
          <Sun className="h-5 w-5" />
        ) : (
          <Moon className="h-5 w-5" />
        )}
      </div>

      {/* MAIN CARD */}
      <div className="container flex h-screen items-center justify-center p-4">
        <div className="card relative w-full max-w-[460px] overflow-hidden rounded-[1.75rem] border border-black/10 bg-white/80 px-[1.8rem] py-8 text-gray-900 backdrop-blur-[20px] shadow-[0_25px_50px_rgba(0,0,0,.4)] transition-all duration-400 dark:border-white/15 dark:bg-gray-900/80 dark:text-white">
          {/* LOGO */}
          <div className="logo mb-4 text-center">
            <GraduationCap className="inline-block h-[2.8rem] w-[2.8rem] bg-gradient-to-tr from-[#10b981] to-[#0ea5e9] bg-clip-text text-transparent drop-shadow-[0_4px_8px_rgba(0,0,0,.3)]" />
          </div>

          <h2 className="text-center text-lg font-medium text-gray-600 dark:text-gray-400 -mb-2 opacity-80">
            College
          </h2>
          <h1 className="mb-[.3rem] bg-gradient-to-r from-[#34d399] to-[#22d3ee] bg-clip-text text-center text-[1.9rem] font-extrabold text-transparent">
            College ERP
          </h1>
          <p className="tagline mb-6 text-center text-[.9rem] opacity-85 text-gray-700 dark:text-gray-300">
            Welcome back! Please login to continue
          </p>

          {/* GLOBAL ERROR */}
          {globalError && (
            <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm dark:bg-red-900/20 dark:border-red-800">
              <AlertCircle className="h-5 w-5 flex-shrink-0 text-red-600 dark:text-red-400" />
              <div>
                <p className="font-medium text-red-900 dark:text-red-300">
                  Login Failed
                </p>
                <p className="text-red-700 dark:text-red-400">{globalError}</p>
              </div>
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleSubmit} noValidate>
            {/* EMAIL */}
            <div className="input-group relative mb-4">
              <Mail className="input-icon absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full rounded-2xl border ${
                  fieldErrors.email
                    ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600"
                } bg-gray-50 px-4 py-4 pl-12 text-gray-900 placeholder:text-gray-500 transition-all duration-300 focus:bg-white focus:outline-none dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-400 dark:focus:bg-gray-700`}
              />
              {fieldErrors.email && (
                <p className="mt-1.5 flex items-center gap-1 pl-12 text-sm text-red-600 dark:text-red-400">
                  <AlertCircle className="h-4 w-4" />
                  {fieldErrors.email}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div className="input-group relative mb-4">
              <Lock className="input-icon absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full rounded-2xl border ${
                  fieldErrors.password
                    ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600"
                } bg-gray-50 px-4 py-4 pl-12 pr-12 text-gray-900 placeholder:text-gray-500 transition-all duration-300 focus:bg-white focus:outline-none dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-400 dark:focus:bg-gray-700`}
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer border-none bg-transparent p-0 text-gray-500 dark:text-gray-400"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
              {fieldErrors.password && (
                <p className="mt-1.5 flex items-center gap-1 pl-12 text-sm text-red-600 dark:text-red-400">
                  <AlertCircle className="h-4 w-4" />
                  {fieldErrors.password}
                </p>
              )}
            </div>

            {/* OPTIONS */}
            <div className="my-4 flex items-center justify-between text-[.85rem]">
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="mr-[.4rem]" />
                <span className="text-gray-700 dark:text-gray-300">
                  Remember me
                </span>
              </label>
              <button
                type="button"
                onClick={() =>
                  setGlobalError("Forgot Password is not implemented.")
                }
                className="cursor-pointer border-none bg-transparent p-0 text-blue-600 hover:underline dark:text-blue-400"
              >
                Forgot Password?
              </button>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="primary relative w-full overflow-hidden rounded-2xl border-none bg-gradient-to-r from-blue-600 to-blue-500 p-4 text-base font-semibold text-white transition-all duration-300 hover:from-blue-700 hover:to-blue-600 active:translate-y-0 disabled:opacity-70"
            >
              <span>{isSubmitting ? "Signing in..." : "Login"}</span>
              {isSubmitting && (
                <div className="absolute right-4 top-1/2 h-[1.2rem] w-[1.2rem] -translate-y-1/2 rounded-full border-2 border-transparent border-t-white animate-spin" />
              )}
            </button>

            {/* REGISTER – FIXED */}
            <p className="mt-[1.2rem] text-center text-[.85rem] text-gray-700 dark:text-gray-300">
              Don’t have an account?{" "}
              <Link
                to="/register"
                className="text-blue-600 hover:underline dark:text-blue-400 font-medium"
              >
                Register
              </Link>
            </p>
          </form>

          {/* FOOTER */}
          <footer className="mt-6 text-center text-[.75rem] opacity-70 text-gray-600 dark:text-gray-400">
            © 2025{" "}
            <a
              href="#"
              className="text-blue-600 hover:underline dark:text-blue-400"
            >
              Your College Name
            </a>
            . Powered by ERP v2.0
          </footer>
        </div>
      </div>
    </>
  );
};

export default Login;
