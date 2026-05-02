import React from "react";
import { Trash2 } from "lucide-react";

const CartItem = ({ item, index, removeFromCart, updateQuantity }) => {
  const totalItem = item.price * item.quantity;

  return (
    <div
      className="
        flex gap-3 sm:gap-4
        bg-gradient-to-br from-[#0e1320] to-[#0a0d16]
        border border-white/10
        rounded-xl sm:rounded-2xl
        p-3 sm:p-4
        transition-all
      "
    >
      {/* IMAGE */}
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-black/40 rounded-lg flex items-center justify-center shrink-0">
        <img
          src={item.selectedColor?.image || item.image}
          alt={item.name}
          className="max-h-full object-contain"
        />
      </div>

      {/* INFO */}
      <div className="flex-1 flex flex-col justify-between min-w-0">
        
        <div>
          <h4 className="text-white font-semibold text-xs sm:text-sm line-clamp-2">
            {item.name}
          </h4>

          <p className="text-gray-300 text-[10px] sm:text-xs mt-1">
            🎨 {item.selectedColor?.name || "Estándar"}
          </p>
        </div>

        {/* CONTROLES */}
        <div className="flex items-center gap-2 mt-2 sm:mt-3">

          <button
            onClick={() => updateQuantity(index, item.quantity - 1)}
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-md bg-white/10 text-white text-sm"
          >
            −
          </button>

          <span className="text-white text-xs sm:text-sm font-medium">
            {item.quantity}
          </span>

          <button
            onClick={() => updateQuantity(index, item.quantity + 1)}
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-md bg-white/10 text-white text-sm"
          >
            +
          </button>

        </div>
      </div>

      {/* PRECIO + DELETE */}
      <div className="flex flex-col justify-between items-end">
        
        <span className="text-white font-bold text-sm sm:text-lg">
          ${totalItem.toLocaleString("es-AR")}
        </span>

        <button
          onClick={() => removeFromCart(index)}
          className="text-red-400 text-sm"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;