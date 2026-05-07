import React, { useEffect } from "react";
import {
  LayoutGrid,
  Star,
  Trophy,
  Gift,
  Home,
  Mail,
  Camera,
  X,
  Globe,
  Beer,
  Cake,
  Shapes,
  Flower2,
  Gamepad,
  Key,
  Coffee,
  Rabbit,
  ChevronRight
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import logo from "./../../assets/logo.png";

const Sidebar = ({
  selectedCategory,
  setSelectedCategory,
  isOpen,
  setIsOpen,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => (document.body.style.overflow = "");
  }, [isOpen]);

  const menu = [
    { id: "catalogo", label: "Catálogo", icon: LayoutGrid, path: "/" },
    { id: "tendencias", label: "Tendencias", icon: Star, path: "/tendencias" },
  ];

  const categories = [
    { name: "Mundial", icon: Globe },
    { name: "Llaveros", icon: Key },
    { name: "Caja de Figuritas", icon: Gift },
    { name: "Chop", icon: Beer },
    { name: "Mates", icon: Coffee },
    { name: "Pascua", icon: Rabbit },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  const handleCategory = (category) => {
    navigate(`/?category=${encodeURIComponent(category)}`);
    setSelectedCategory(category);
    setIsOpen(false);
  };

  return (
    <>
      {/* 🌑 Overlay con desenfoque dinámico */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* ⚡ SIDEBAR PRINCIPAL */}
      <aside
        className={`
          fixed top-0 left-0 h-[100dvh] w-[280px]
          bg-[#0D0D0E]/95 backdrop-blur-2xl
          border-r border-white/5 z-50
          transform transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)]
          ${isOpen ? "translate-x-0 shadow-[20px_0_60px_rgba(0,0,0,0.5)]" : "-translate-x-full"}
          md:translate-x-0 flex flex-col
        `}
      >
        {/* ✨ Glow decorativo superior */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#00A3FF]/10 to-transparent pointer-events-none" />

        <div className="flex flex-col h-full relative z-10">
          
          {/* 🆔 Header / Logo */}
          <div className="p-8 flex items-center justify-between">
            <div
              onClick={() => handleNavigate("/")}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="relative">
                <div className="absolute -inset-2 bg-[#00A3FF] blur-xl opacity-0 group-hover:opacity-30 transition duration-500" />
                <img
                  src={logo}
                  alt="Tridexa Logo"
                  className="w-10 h-10 relative z-10 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                />
              </div>
              <div className="flex flex-col">
                <h1 className="text-white text-lg font-black tracking-tighter leading-none">
                  TRIDEXA<span className="text-[#00A3FF]">3D</span>
                </h1>
                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-[0.2em] mt-1">Lab Studio</span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="md:hidden p-2 rounded-full bg-white/5 text-gray-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* 🧭 Navegación Principal */}
          <nav className="flex-1 px-4 overflow-y-auto custom-scrollbar space-y-8 py-4">
            
            {/* Sección: Menu Principal */}
            <div className="space-y-1.5">
              <p className="px-4 text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] mb-4">Navegación</p>
              {menu.map((item) => {
                const Icon = item.icon;
                const isActive = currentPath === item.path;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.path)}
                    className={`w-full group flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300 ${
                      isActive
                        ? "bg-[#00A3FF]/10 text-[#00A3FF] shadow-[inset_0_0_20px_rgba(0,163,255,0.05)]"
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} className={isActive ? "animate-pulse" : ""} />
                      <span className="text-sm font-bold tracking-tight">{item.label}</span>
                    </div>
                    {isActive && (
                      <motion.div layoutId="activeDot" className="w-1 h-1 rounded-full bg-[#00A3FF] shadow-[0_0_8px_#00A3FF]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Sección: Categorías (El Core de Tridexa) */}
            <div className="space-y-1">
              <div className="px-4 flex items-center justify-between mb-4">
                <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Colecciones</p>
                <div className="h-[1px] flex-1 ml-4 bg-white/5" />
              </div>

              <button
                onClick={() => handleCategory("Todos")}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
                  selectedCategory === "Todos"
                    ? "text-white font-bold"
                    : "text-gray-500 hover:text-gray-300"
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full ${selectedCategory === "Todos" ? "bg-[#00A3FF]" : "bg-gray-800"}`} />
                <span className="text-xs uppercase tracking-widest">Todos los modelos</span>
              </button>

              <div className="grid gap-1 mt-2">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = selectedCategory === cat.name;

                  return (
                    <button
                      key={cat.name}
                      onClick={() => handleCategory(cat.name)}
                      className={`w-full group flex items-center justify-between px-4 py-2.5 rounded-xl transition-all duration-200 ${
                        isActive
                          ? "bg-white/5 text-[#00A3FF]"
                          : "text-gray-500 hover:text-gray-300 hover:bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-lg transition-colors ${isActive ? "bg-[#00A3FF]/10 text-[#00A3FF]" : "bg-transparent group-hover:text-white"}`}>
                          <Icon size={16} />
                        </div>
                        <span className="text-sm font-medium">{cat.name}</span>
                      </div>
                      <ChevronRight size={12} className={`opacity-0 transition-all transform ${isActive ? "opacity-100 translate-x-0" : "group-hover:opacity-50 -translate-x-2"}`} />
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>

          {/* FOOTER */}
          <div className="px-6 pb-[calc(env(safe-area-inset-bottom)+20px)]">
            <div className="pt-6 border-t border-white/5 flex flex-col items-center gap-4">
              
              <div className="flex items-center gap-6">
                <a
                  href="https://instagram.com/tridexa.3d.lab"
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-500 hover:text-[#00A3FF] transition hover:scale-110"
                >
                  <Camera size={20} />
                </a>

                <a
                  href="mailto:tridexa.3d.lab@gmail.com"
                  className="text-gray-500 hover:text-[#00A3FF] transition hover:scale-110"
                >
                  <Mail size={20} />
                </a>
              </div>

              <div className="flex flex-col items-center gap-2 mt-1">
  {/* Marca */}
  <p className="text-[8px] text-gray-700 font-black tracking-[0.4em] uppercase">
    Tridexa Lab
  </p>

  {/* versión */}
  <div className="flex items-center gap-2">
    <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-gray-800"></span>
    <span className="text-[7px] text-[#00A3FF]/50 font-bold">V1.0.0</span>
    <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-gray-800"></span>
  </div>

  {/* BAMIO (firma pro) */}
  <a
                href="https://bamio.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="group relative px-4 py-2 rounded-full border border-white/5 hover:border-[#00A3FF]/30 transition-all duration-500"
              >
                <span className="text-[8px] text-gray-500 tracking-[0.2em] uppercase group-hover:text-gray-400">Powered by</span>
                <span className="ml-2 text-[10px] font-black tracking-widest text-white group-hover:text-[#00A3FF] transition-colors">
                  BAMIO<span className="text-[#00A3FF]">.DEV</span>
                </span>
                <div className="absolute inset-0 bg-[#00A3FF]/5 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
</div>
            </div>
          </div>

        </div>
      </aside>
    </>
  );
};

export default Sidebar;