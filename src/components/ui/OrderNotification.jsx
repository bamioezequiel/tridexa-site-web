import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Clock, ShieldCheck, X } from "lucide-react";
import { products } from "./../../data/products";

const NAMES = ["Anónimo"];
const CITIES = ["Buenos Aires"];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

const getRandomTimeAgo = () => {
  const minutes = Math.floor(Math.random() * 12) + 1;
  return `hace ${minutes} min`;
};

const OrderNotification = () => {
  const [show, setShow] = useState(false);
  const [notification, setNotification] = useState(null);

  // 🔥 FILTRO CLAVE
  const trendingProducts = products.filter(p => p.trend === true);

  const generateNotification = () => {
    const source = trendingProducts.length > 0 ? trendingProducts : products; 
    // fallback por si no hay trending

    const product = getRandom(source);

    return {
      name: getRandom(NAMES),
      city: getRandom(CITIES),
      productName: product.name,
      image: product.image,
      time: getRandomTimeAgo(),
    };
  };

  useEffect(() => {
    const DISPLAY_DURATION = 7000;

    const getNextInterval = () =>
      (Math.floor(Math.random() * 15) + 15) * 60 * 1000;

    const trigger = () => {
      setNotification(generateNotification());
      setShow(true);
      setTimeout(() => setShow(false), DISPLAY_DURATION);
    };

    const initialTimeout = setTimeout(trigger, 15000);

    let timeout;
    const loop = () => {
      timeout = setTimeout(() => {
        trigger();
        loop();
      }, getNextInterval());
    };

    loop();

    return () => {
      clearTimeout(initialTimeout);
      clearTimeout(timeout);
    };
  }, []);

  const handleClose = () => setShow(false);

  if (!notification) return null;

  return (
    <div className="fixed bottom-6 left-6 z-[100] pointer-events-none">
      <AnimatePresence>
        {show && (
          <motion.div
            onClick={handleClose}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative pointer-events-auto bg-[#111113]/90 backdrop-blur-2xl border border-white/10 p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-4 min-w-[320px] cursor-pointer"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleClose();
              }}
              className="absolute top-2 right-2 p-1 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
            >
              <X size={14} />
            </button>

            <div className="w-14 h-14 rounded-xl overflow-hidden border border-white/10 bg-black/40 flex-shrink-0">
              <img
                src={notification.image}
                alt={notification.productName}
                className="w-full h-full object-contain p-1"
              />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 mb-1">
                <ShieldCheck size={10} className="text-[#00A3FF]" />
                <span className="text-[10px] font-black text-[#00A3FF] uppercase tracking-[0.2em]">
                  Compra Verificada
                </span>
              </div>

              <p className="text-sm font-black text-white leading-tight">
                {notification.name} de {notification.city}
              </p>

              <p className="text-[11px] text-gray-400 font-medium">
                compró <span className="text-white">{notification.productName}</span>
              </p>

              <div className="flex items-center gap-1.5 mt-2 text-[9px] text-gray-500 font-bold uppercase tracking-wider">
                <Clock size={10} />
                <span>{notification.time}</span>
              </div>
            </div>

            <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#00A3FF] rounded-r-2xl opacity-40" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OrderNotification;