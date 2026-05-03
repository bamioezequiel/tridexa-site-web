import React, { useState, useMemo, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "../components/product/ProductCard";
import { products } from "../data/products";
import {
  Sparkles,
  PackageSearch,
  ChevronDown,
  SortAsc,
  Filter,
  Layers,
  X
} from "lucide-react";

const Catalog = ({ search = "" }) => {
  // Cambiamos el estado inicial a "default" para controlar el orden por ID
  const [sort, setSort] = useState("default");
  const ITEMS_PER_PAGE = 12;
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get("category") || "Todos";
  const isAll = category === "Todos";

  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [category, search]);

  const processedProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchesCategory =
          isAll || (p.categories && p.categories.includes(category));
          return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        // Orden por ID Descendente: Los IDs más altos (Chops) primero, IDs bajos (Pascua) al final
        if (sort === "default") return b.id - a.id; 
        if (sort === "az") return a.name.localeCompare(b.name);
        if (sort === "za") return b.name.localeCompare(a.name);
        if (sort === "price-low") return a.price - b.price;
        if (sort === "price-high") return b.price - a.price;
        return 0;
      });
  }, [search, category, sort, isAll]);

  const visibleProducts = processedProducts.slice(0, visibleCount);
  const hasMore = visibleCount < processedProducts.length;

  return (
    <div className="flex-1 min-h-screen bg-[#0D0D0E] text-white selection:bg-[#00A3FF]/30 overflow-x-hidden">
      
      {/* 🌌 BACKGROUND AMBIENT */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#00A3FF]/10 blur-[120px] md:blur-[180px] rounded-full animate-pulse" />
        <div className="absolute bottom-[10%] left-[-10%] w-[250px] md:w-[450px] h-[250px] md:h-[450px] bg-blue-600/5 blur-[100px] md:blur-[150px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 py-10 md:py-16">
        
        {/* 🚀 HERO SECTION */}
        <header className="mb-12 md:mb-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            
            <div className="space-y-6 max-w-3xl">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00A3FF]/10 border border-[#00A3FF]/20 text-[#00A3FF] text-[10px] md:text-xs font-black uppercase tracking-[0.15em] backdrop-blur-md"
              >
                <Sparkles size={14} className="animate-pulse" />
                {isAll ? "Laboratorio de Impresión" : "Categoría de Colección"}
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9]"
              >
                {isAll ? "Catálogo" : category}{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-[#00A3FF] to-[#00A3FF]/60 drop-shadow-2xl">
                  Tridexa 3D
                </span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-gray-400 text-base md:text-lg font-medium leading-relaxed max-w-xl"
              >
                {isAll
                  ? "Regalos, decoración y piezas únicas hechas a medida. Explorá nuestros diseños y llevá tus ideas a la realidad."
                  : `Explorá nuestra selección de ${category} con terminaciones de alta calidad y diseño paramétrico.`}
              </motion.p>
            </div>

            {/* INDICADOR DE DISEÑOS */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-4 px-6 py-5 bg-[#111113]/80 border border-white/5 backdrop-blur-xl rounded-3xl shadow-2xl hover:border-[#00A3FF]/30 transition-all group"
            >
              <div className="p-3 bg-[#00A3FF]/10 rounded-2xl group-hover:scale-110 transition-transform">
                <Layers size={24} className="text-[#00A3FF]" />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-white leading-none tracking-tight">
                  {processedProducts.length}
                </span>
                <span className="text-[10px] font-bold text-[#00A3FF] uppercase tracking-widest mt-1">
                  Diseños Listos
                </span>
              </div>
            </motion.div>
          </div>
        </header>

        {/* 🎛️ TOOLBAR */}
        <div className="sticky top-6 z-30 mb-12">
          <div className="bg-[#111113]/70 backdrop-blur-3xl border border-white/10 rounded-2xl md:rounded-full p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-3 pl-4 overflow-x-auto w-full md:w-auto no-scrollbar">
              <Filter size={14} className="text-gray-500 shrink-0" />
              <div className="flex gap-2">
                <AnimatePresence mode="popLayout">
                  {!isAll && (
                    <motion.button
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      onClick={() => navigate("/")}
                      className="flex items-center gap-2 px-3 py-1.5 bg-[#00A3FF]/10 border border-[#00A3FF]/20 rounded-full text-[#00A3FF] text-[10px] font-bold uppercase tracking-wider hover:bg-[#00A3FF]/20 transition-colors"
                    >
                      {category} <X size={12} />
                    </motion.button>
                  )}
                  {search && (
                    <motion.div 
                      layout
                      className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-white text-[10px] font-bold"
                    >
                      Buscando: "{search}"
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center w-full md:w-auto bg-black/40 rounded-xl md:rounded-full px-4 py-1 border border-white/5 hover:border-white/20 transition-colors">
              <SortAsc size={16} className="text-[#00A3FF]" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent text-xs font-bold px-3 py-3 focus:outline-none cursor-pointer w-full md:w-44 uppercase tracking-widest"
              >
                {/* Agregamos la opción por defecto que usa el orden de IDs */}
                <option value="default">Sugeridos</option>
                <option value="az">A → Z</option>
                <option value="za">Z → A</option>
                <option value="price-low">Menor Precio</option>
                <option value="price-high">Mayor Precio</option>
              </select>
              <ChevronDown size={14} className="text-gray-600" />
            </div>
          </div>
        </div>

        {/* 🧱 GRID DE PRODUCTOS */}
        <AnimatePresence mode="wait">
          {visibleProducts.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 md:gap-10"
            >
              {visibleProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-40 text-center"
            >
              <div className="p-8 bg-[#111113] rounded-[2.5rem] border border-white/5 mb-8 shadow-inner">
                <PackageSearch size={50} className="text-gray-700" />
              </div>
              <h3 className="text-2xl font-black text-white">No encontramos la pieza</h3>
              <p className="text-gray-500 mt-3 max-w-xs font-medium">
                Ajustá los filtros o la búsqueda para encontrar lo que necesitás.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 🔄 LOAD MORE SECTION */}
        {hasMore && (
          <div className="mt-24 flex flex-col items-center gap-8">
            <div className="flex flex-col items-center gap-3">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">
                Mostrando {visibleProducts.length} de {processedProducts.length} diseños
              </span>
              <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(visibleProducts.length / processedProducts.length) * 100}%` }}
                  className="h-full bg-gradient-to-r from-[#00A3FF] to-blue-400"
                />
              </div>
            </div>
            
            <button
              onClick={() => setVisibleCount(prev => prev + ITEMS_PER_PAGE)}
              className="group relative px-12 py-5 bg-white text-black rounded-full font-black text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#00A3FF] hover:text-white hover:scale-105 active:scale-95 shadow-2xl"
            >
              Cargar más modelos
            </button>
          </div>
        )}

        {/* 📋 FOOTER */}
        <footer className="mt-40 pt-16 border-t border-white/5 text-center">
          <p className="text-[10px] md:text-xs font-black text-gray-600 uppercase tracking-[0.4em]">
            Tridexa 3D Lab © 2026
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Catalog;