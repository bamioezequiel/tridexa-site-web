import React from "react";
import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";
import { generateWhatsAppLink } from "../../utils/whatsapp";
import { X, ShoppingCart } from "lucide-react";

const CartDrawer = () => {
  const {
    cart,
    isOpen,
    setIsOpen,
    removeFromCart,
    updateQuantity,
    total,
  } = useCart();

  return (
    <>
      {/* OVERLAY */}
      <div
        onClick={() => setIsOpen(false)}
        className={`
          fixed inset-0 z-40
          bg-black/70 backdrop-blur-md
          transition-all duration-300
          ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
      />

      {/* DRAWER */}
      <div
        className={`
          fixed top-0 right-0 h-full
          w-full sm:w-[420px]   /* 🔥 FULL en mobile */
          bg-[#07090f]
          border-l border-white/10
          z-50
          transform transition-transform duration-300
          flex flex-col
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* HEADER */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-lg">
              <ShoppingCart className="text-white" size={22} />
            </div>

            <div>
              <h2 className="text-white font-bold text-base sm:text-lg">
                Tu pedido
              </h2>
              <p className="text-gray-300 text-xs sm:text-sm">
                Revisá antes de enviar
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg hover:bg-white/10 transition"
          >
            <X size={18} className="text-white" />
          </button>
        </div>

        {/* ITEMS */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center mt-20">
              <p className="text-lg sm:text-xl text-white mb-2">
                🛒 Carrito vacío
              </p>
              <p className="text-xs sm:text-sm text-gray-300">
                Agregá productos para empezar
              </p>
            </div>
          ) : (
            cart.map((item, i) => (
              <CartItem
                key={`${item.id}-${item.selectedColor?.name}-${i}`}
                item={item}
                index={i}
                removeFromCart={removeFromCart}
                updateQuantity={updateQuantity}
              />
            ))
          )}
        </div>

        {/* FOOTER */}
        <div className="p-4 sm:p-5 border-t border-white/10 bg-black pb-[calc(env(safe-area-inset-bottom)+16px)]">
          
          {/* TOTAL */}
          <div className="flex justify-between items-center mb-4 sm:mb-5">
            <span className="text-gray-300 text-xs sm:text-sm">
              Total
            </span>

            <span className="text-white text-xl sm:text-2xl font-black">
              ${total.toLocaleString("es-AR")}
            </span>
          </div>

          {/* BOTÓN */}
          <a
            href={generateWhatsAppLink(cart)}
            target="_blank"
            rel="noreferrer"
            className="
              block text-center
              bg-gradient-to-r from-[#00c8ff] to-[#0090ff]
              text-black
              py-3 rounded-xl font-bold text-sm sm:text-base
              transition-all duration-300
              active:scale-95
              sm:hover:scale-[1.03]
            "
          >
            📲 Enviar pedido por WhatsApp
          </a>

          <p className="text-[10px] sm:text-xs text-gray-400 text-center mt-3">
            Te respondemos en minutos ⚡
          </p>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;