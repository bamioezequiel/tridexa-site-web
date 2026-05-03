import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import ColorSelector from "../components/product/ColorSelector";
import { 
  ShoppingCart, 
  ArrowLeft, 
  ShieldCheck, 
  Layers, 
  Maximize,
  CheckCircle2,
  Box,
  Flame,
  Banknote,
  AlignLeft,
  Percent,
  Clock
} from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === Number(id));
  
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]);
  const [activeImage, setActiveImage] = useState(product?.image);
  const [isAdded, setIsAdded] = useState(false);

  const galleryImages = Array.from(
    new Set(
      [
        product?.image,
        ...(product?.images || []),
        ...(product?.colors?.map(c => c.image) || [])
      ].filter(Boolean)
    )
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (selectedColor?.image) {
      setActiveImage(selectedColor.image);
    }
  }, [selectedColor]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0D0D0E] text-white">
        <Box size={48} className="text-gray-600 mb-4 opacity-50" />
        <h2 className="text-2xl font-black uppercase tracking-widest mb-4">Pieza no encontrada</h2>
        <button onClick={() => navigate("/")} className="text-[#00A3FF] flex items-center gap-2 hover:text-white transition-colors">
          <ArrowLeft size={18} /> Volver al catálogo
        </button>
      </div>
    );
  }

  // 💡 Lógica de Marketing: Precio Original
  const originalPrice = product.discount 
    ? Math.round(product.price / (1 - product.discount / 100)) 
    : null;

  const handleAdd = () => {
    addToCart({ ...product, selectedColor, quantity: 1 });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2500);
  };

  return (
    <div className="max-w-[1500px] mx-auto px-1 md:px-5 py-1 bg-[#0D0D0E] text-white pb-24">
      
      {/* 🔙 HEADER BREADCRUMBS */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="group flex items-center gap-3 text-gray-400 hover:text-white transition-all duration-300">
          <div className="p-2 rounded-full bg-[#1A1A1D] border border-white/5 group-hover:bg-[#00A3FF]/10 group-hover:border-[#00A3FF]/30 transition-all">
            <ArrowLeft size={18} className="group-hover:text-[#00A3FF]" />
          </div>
          <span className="text-xs font-black uppercase tracking-widest">Volver</span>
        </button>
        <div className="hidden md:flex text-[10px] text-gray-600 font-bold uppercase tracking-widest bg-[#1A1A1D] px-4 py-2 rounded-full border border-white/5">
          Catálogo <span className="mx-2">/</span> {product.categories?.join(" / ")} <span className="mx-2">/</span> <span className="text-[#00A3FF]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-12 gap-8 lg:gap-16">
        
         
        {/* 📸 GALERÍA DE IMÁGENES */}
        <div className="lg:col-span-7 flex flex-col gap-6 lg:sticky lg:top-8 lg:h-max">
          <div className="relative aspect-square md:h-[600px] rounded-[3rem] bg-gradient-to-br from-[#141417] to-[#0D0D0E] border border-white/5 flex items-center justify-center overflow-hidden group shadow-2xl">
            
            {/* Badges Flotantes en Imagen */}
            {product.discount > 0 && (
              <div className="absolute top-8 left-8 z-20 bg-[#C8FF00] text-black px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-tighter shadow-[0_8px_25px_rgba(200,255,0,0.4)] flex items-center gap-2 animate-bounce">
                <Percent size={14} strokeWidth={3} /> {product.discount}% OFF
              </div>
            )}

            <div className="absolute top-8 right-8 z-20 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
              <div className={`w-1.5 h-1.5 rounded-full ${product.stock > 0 ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              <span className="text-[9px] font-black uppercase tracking-widest text-white/90">
                {product.stock > 0 ? 'Con Stock' : 'Sin Stock'}
              </span>
            </div>

            <img
              src={activeImage}
              alt={product.name}
              className="relative z-10 w-[82%] h-[82%] object-contain drop-shadow-[0_35px_60px_rgba(0,0,0,0.8)] transition-all duration-700 md:group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Miniaturas */}
          <div className="flex flex-row gap-4 overflow-x-auto pb-4 custom-scrollbar snap-x">
            {galleryImages.map((img, idx) => (
              <button 
                key={idx}
                onMouseEnter={() => setActiveImage(img)}
                onClick={() => setActiveImage(img)}
                className={`
                  relative w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-2xl bg-[#141417] border-2 transition-all duration-300 overflow-hidden snap-start
                  ${activeImage === img ? 'border-[#00A3FF] shadow-[0_0_20px_rgba(0,163,255,0.2)]' : 'border-white/5 hover:border-white/20'}
                `}
              >
                <img src={img} alt={`Vista ${idx}`} className="w-full h-full object-contain p-3" />
              </button>
            ))}
          </div>
        </div>

        {/* 📝 INFO Y COMPRA */}
        <div className="lg:col-span-5 flex flex-col">
          
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <span className="px-3 py-1 bg-[#00A3FF]/10 border border-[#00A3FF]/20 text-[#00A3FF] text-[9px] font-black uppercase tracking-widest rounded-full">
              {product.categories?.join(" / ")}
            </span>
            {product.trend && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/5 border border-white/10 text-white text-[9px] font-black uppercase tracking-widest rounded-full font-bold">
                <Flame size={10} className="text-[#00A3FF]" /> Tendencia
              </span>
            )}
          </div>

          <h1 className="text-4xl md:text-6xl font-black leading-none mb-6 tracking-tighter">
            {product.name}
          </h1>

          {/* 💰 PRECIO CON ESTRATEGIA DE MARKETING */}
          <div className="mb-8">
            {/* ⏳ BADGE DE URGENCIA DINÁMICO (NUEVO) */}
            {product.discount > 0 && product.discountTime && (
              <div className="flex items-center gap-2 mb-4 text-[10px] font-black text-[#FF4444] uppercase tracking-widest bg-[#FF4444]/5 py-2 px-4 rounded-xl border border-[#FF4444]/10 w-fit shadow-[0_0_20px_rgba(255,68,68,0.1)]">
                <Clock size={12} className="animate-pulse" />
                La oferta termina en {product.discountTime}
              </div>
            )}

            {product.discount > 0 && (
              <div className="flex items-center gap-3 mb-1">
                <span className="text-gray-500 line-through text-xl font-medium">
                  ${originalPrice.toLocaleString("es-AR")}
                </span>
                <span className="text-[#C8FF00] text-[10px] font-black bg-[#C8FF00]/10 px-2 py-0.5 rounded-md border border-[#C8FF00]/20 uppercase">
                  Ahorrás ${ (originalPrice - product.price).toLocaleString("es-AR") }
                </span>
              </div>
            )}
            <div className="flex items-baseline gap-2">
              <span className="text-5xl md:text-7xl font-black text-[#00A3FF] tracking-tighter">
                ${product.price.toLocaleString("es-AR")}
              </span>
              <span className="text-sm font-bold text-gray-500 uppercase">Ars</span>
            </div>
          </div>

          {/* BENEFICIOS RÁPIDOS */}
          <div className="bg-[#141417] p-5 rounded-[2rem] border border-white/5 mb-8 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400">
              <Banknote size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Pago Seguro</p>
              <p className="text-xs text-gray-400">Transferencia o efectivo al retirar</p>
            </div>
          </div>

          {/* DESCRIPCIÓN */}
          <div className="mb-8">
            <h3 className="text-[10px] text-gray-500 uppercase mb-3 font-black tracking-widest flex items-center gap-2">
              <AlignLeft size={14} /> La Pieza
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed border-l-2 border-white/5 pl-4">
              {product.description || "Producto impreso en 3D de alta resolución con acabado premium."}
            </p>
          </div>

          {/* SELECTOR DE COLOR */}
          <div className="mb-8 bg-[#1A1A1D]/50 p-6 rounded-[2rem] border border-white/5">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Material & Color</span>
              <span className="text-[#00A3FF] font-black text-sm uppercase">{selectedColor?.name}</span>
            </div>
            <ColorSelector colors={product.colors} selectedColor={selectedColor} onSelect={setSelectedColor} />
          </div>

          {/* SPECS */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="bg-[#141417] p-4 rounded-2xl border border-white/5 group hover:border-[#00A3FF]/20 transition-colors">
              <Layers size={16} className="text-gray-600 mb-2" />
              <p className="text-[10px] uppercase font-bold text-gray-500">Filamento</p>
              <p className="text-sm font-black text-white">PLA Premium</p>
            </div>
            <div className="bg-[#141417] p-4 rounded-2xl border border-white/5 group hover:border-[#00A3FF]/20 transition-colors">
              <Maximize size={16} className="text-gray-600 mb-2" />
              <p className="text-[10px] uppercase font-bold text-gray-500">Escala</p>
              <p className="text-sm font-black text-white">{product.dimensions || "1:1"}</p>
            </div>
          </div>

          {/* BOTÓN DE ACCIÓN */}
          <div className="sticky bottom-6 lg:relative lg:bottom-0 z-40">
            <button
              onClick={handleAdd}
              className={`
                w-full py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-3 transition-all duration-500
                ${isAdded 
                  ? "bg-green-500 text-black shadow-[0_20px_40px_rgba(34,197,94,0.3)] scale-[0.97]" 
                  : "bg-white text-black hover:bg-[#00A3FF] hover:text-white hover:shadow-[0_20px_50px_rgba(0,163,255,0.4)]"}
              `}
            >
              {isAdded ? (
                <> <CheckCircle2 size={20} strokeWidth={3} /> ¡En el carrito! </>
              ) : (
                <> <ShoppingCart size={20} strokeWidth={3} /> Agregar al pedido </>
              )}
            </button>
            
            <div className="flex items-center justify-center gap-2 mt-6 text-[10px] text-gray-600 font-bold uppercase tracking-widest">
              <ShieldCheck size={14} />
              <span>Garantía de fabricación Tridexa3D</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;