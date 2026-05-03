import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Sparkles, Flame, Percent, Clock } from "lucide-react";
import ColorSelector from "./ColorSelector";

const ProductCard = ({ product }) => {
  const defaultColor = product.colors?.[0] || {
    name: "Estándar",
    hex: "#ffffff",
    image: product.image,
  };

  const [selectedColor, setSelectedColor] = useState(defaultColor);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart({
      ...product,
      quantity: 1,
      selectedColor: {
        name: selectedColor.name || "Estándar",
        hex: selectedColor.hex || "#ffffff",
        image: selectedColor.image || product.image,
      },
    });
  };

  const originalPrice = product.discount 
    ? Math.round(product.price / (1 - product.discount / 100)) 
    : null;

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="
        group relative flex flex-col h-full
        bg-[#0D0D0E] border border-white/5 rounded-2xl
        overflow-hidden transition-all duration-300
        active:scale-[0.98]
        md:hover:border-[#00A3FF]/30
        md:hover:shadow-[0_10px_30px_rgba(0,0,0,0.6)]
      "
    >
      {/* 🖼️ SECCIÓN DE IMAGEN (Contenedor con Ratio Fijo) */}
      <div className="relative aspect-square w-full bg-[#151518] overflow-hidden">
        
        {/* Badges Superiores (Izquierda) */}
        <div className="absolute top-2 left-2 z-30 flex flex-col gap-1.5 max-w-[70%]">
          {product.discount > 0 && (
            <div className="bg-[#C8FF00] text-black px-2 py-0.5 rounded-lg text-[9px] font-black uppercase flex items-center gap-1 shadow-lg animate-pulse w-fit">
              <Percent size={10} strokeWidth={3} /> {product.discount}% OFF
            </div>
          )}
          
          {product.isNew && (
            <div className={`
              ${product.discount ? 'bg-[#00A3FF]' : 'bg-[#00A3FF]'} 
              text-white px-2 py-0.5 rounded-lg text-[8px] font-black uppercase flex items-center gap-1 shadow-lg w-fit
            `}>
              <Sparkles size={10} /> Nuevo
            </div>
          )}
        </div>

        {/* Badge Tendencia (Derecha) */}
        {product.trend && (
          <div className="absolute top-2 right-2 z-20 bg-black/70 backdrop-blur-md border border-[#00A3FF]/30 text-[#00A3FF] px-2 py-0.5 rounded-full text-[8px] font-black uppercase flex items-center gap-1">
            <Flame size={10} /> Hot
          </div>
        )}

        <img
          src={selectedColor.image || product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 md:group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* 📦 SECCIÓN DE INFORMACIÓN (Cuerpo de la Card) */}
      <div className="p-3 md:p-4 flex flex-col flex-grow justify-between gap-3">
        
        {/* Título y Categoría */}
        <div className="min-h-[50px] md:min-h-[60px]">
          <p className="text-[8px] text-[#00A3FF] uppercase font-bold tracking-[0.2em] mb-1">
            {product.categories?.[0]}
          </p>
          <h3 className="text-white text-sm md:text-base font-bold leading-tight line-clamp-2">
            {product.name}
          </h3>
        </div>

        {/* Selector de Color (Protegido contra clicks) */}
        <div 
          className="flex items-center justify-between py-1 border-y border-white/5"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="text-[9px] text-gray-500 uppercase font-medium">Color</span>
          <ColorSelector
            colors={product.colors}
            selectedColor={selectedColor}
            onSelect={setSelectedColor}
            compact
          />
        </div>

        {/* 💰 PRECIO Y ACCIÓN */}
        <div className="space-y-3">
          {/* Badge de Tiempo / Urgencia */}
          {product.discount > 0 && product.discountTime && (
            <div className="flex items-center gap-1.5 text-[9px] font-black text-[#FF4444] uppercase tracking-wider bg-[#FF4444]/5 py-1 px-2 rounded-md border border-[#FF4444]/10 w-fit truncate max-w-full">
              <Clock size={10} className="animate-pulse shrink-0" />
              <span className="truncate">Termina en {product.discountTime}</span>
            </div>
          )}

          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col min-w-0">
              {originalPrice && (
                <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                  <span className="text-[10px] text-gray-500 line-through leading-none">
                    ${originalPrice.toLocaleString("es-AR")}
                  </span>
                  <span className="text-[8px] font-black text-[#C8FF00] bg-[#C8FF00]/10 px-1 py-0.5 rounded border border-[#C8FF00]/20 uppercase whitespace-nowrap">
                    -{product.discount}%
                  </span>
                </div>
              )}
              <p className="text-white font-black text-base md:text-xl leading-none truncate">
                ${product.price.toLocaleString("es-AR")}
              </p>
            </div>

            <button
              onClick={handleAdd}
              aria-label="Agregar al carrito"
              className="
                flex items-center justify-center shrink-0
                bg-white text-black
                w-10 h-10 md:w-11 md:h-11
                rounded-xl
                transition-all duration-300
                active:scale-90
                md:hover:bg-[#00A3FF] md:hover:text-white
                shadow-[0_4px_15px_rgba(255,255,255,0.1)]
                md:hover:shadow-[0_4px_20px_rgba(0,163,255,0.4)]
              "
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;