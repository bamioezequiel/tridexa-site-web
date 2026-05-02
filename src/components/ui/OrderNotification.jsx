import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Clock, ShieldCheck } from "lucide-react";

const OrderNotification = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const FIVE_MINUTES = 20 * 60 * 1000;
    const DISPLAY_DURATION = 8000; 

    const triggerNotification = () => {
      setShow(true);
      setTimeout(() => setShow(false), DISPLAY_DURATION);
    };

    const initialTimeout = setTimeout(triggerNotification, 20000);
    const interval = setInterval(triggerNotification, FIVE_MINUTES);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimeout);
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-[100] pointer-events-none">
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
            className="pointer-events-auto bg-[#111113]/90 backdrop-blur-2xl border border-white/10 p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-5 min-w-[300px]"
          >
            {/* ICONO */}
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 bg-[#00A3FF]/10 rounded-xl flex items-center justify-center border border-[#00A3FF]/20">
                <Package size={22} className="text-[#00A3FF]" />
              </div>
              <div className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00A3FF] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00A3FF]"></span>
              </div>
            </div>

            {/* CONTENIDO ACTUALIZADO */}
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 mb-1">
                <ShieldCheck size={10} className="text-[#00A3FF]" />
                <span className="text-[10px] font-black text-[#00A3FF] uppercase tracking-[0.2em]">
                  Compra Verificada
                </span>
              </div>
              
              <h4 className="text-sm font-black text-white uppercase tracking-tight leading-none">
                Nueva compra realizada
              </h4>
              
              <p className="text-[11px] text-gray-500 font-bold uppercase tracking-wider mt-1.5">
                Por: <span className="text-gray-300">Usuario Anónimo</span>
              </p>

              <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-white/5 text-[9px] text-gray-600 font-black uppercase tracking-[0.1em]">
                <Clock size={10} />
                <span>Enviado a producción hace un instante</span>
              </div>
            </div>

            {/* ACCENTO LATERAL */}
            <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#00A3FF] rounded-r-2xl opacity-40" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OrderNotification;