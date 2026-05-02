import React, { useRef, useEffect } from "react";
import { useCart } from "../../context/CartContext";
import { Search, ShoppingBag, X, Command, Menu } from "lucide-react";

const Navbar = ({ search, setSearch, onOpenSidebar }) => {
  const { cart, total, setIsOpen } = useCart();
  const searchInputRef = useRef(null);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0D0D0E]/90 backdrop-blur-xl border-b border-white/5">
      
      <div className="max-w-[1500px] mx-auto px-3 md:px-10 py-3 flex items-center gap-3 md:gap-8">

       {/* ☰ MOBILE MENU */}
      <button
        onClick={() => onOpenSidebar?.()}
        className="md:hidden p-2 rounded-lg bg-[#111114] border border-white/5 text-gray-300 active:scale-95"
      >
        <Menu size={20} />
      </button>

        {/* 🔍 SEARCH */}
        <div className="flex-1">
          <div className="relative group">
            
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-[#00A3FF]"
            />

            <input
              ref={searchInputRef}
              type="text"
              placeholder="Buscar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
                w-full
                bg-[#111114]
                border border-white/5
                rounded-xl
                pl-10 pr-10 md:pr-16 py-2.5
                text-white text-sm
                placeholder:text-gray-600
                focus:outline-none
                focus:border-[#00A3FF]/40
                focus:ring-2 focus:ring-[#00A3FF]/10
                transition
              "
            />

            {/* LIMPIAR */}
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
              >
                <X size={14} />
              </button>
            )}

            {/* CMD K SOLO DESKTOP */}
            {!search && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1 bg-white/5 border border-white/10 px-2 py-1 rounded text-gray-500 text-[10px]">
                <Command size={10} />
                K
              </div>
            )}
          </div>
        </div>

        {/* 🛒 CARRITO */}
        <button
          onClick={() => setIsOpen(true)}
          className="
            relative flex items-center gap-2
            bg-[#111114]
            border border-white/5
            px-3 md:px-4 py-2
            rounded-xl
            hover:border-[#00A3FF]/30
            transition
          "
        >
          {/* TEXTO SOLO DESKTOP */}
          <div className="hidden md:flex flex-col leading-none">
            <span className="text-[9px] text-gray-500 uppercase">Carrito</span>
            <span className="text-white text-sm font-bold">
              ${total.toLocaleString("es-AR")}
            </span>
          </div>

          {/* ICONO */}
          <div className="relative bg-white text-black p-2.5 rounded-lg">
            <ShoppingBag size={18} />

            {totalItems > 0 && (
              <span className="
                absolute -top-2 -right-2
                bg-[#00A3FF] text-black text-[10px] font-bold
                w-5 h-5 flex items-center justify-center
                rounded-full
              ">
                {totalItems}
              </span>
            )}
          </div>
        </button>
      </div>
    </header>
  );
};

export default Navbar;