import React from "react";

const WhatsAppButton = () => {
  const phoneNumber = "541153262729";
  const message = "Hola! 👋 Quería consultar por un producto del catálogo.";
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed 
        bottom-[calc(env(safe-area-inset-bottom)+16px)] 
        right-4 sm:right-6
        z-[100] 
        group
      "
      title="Consultanos por WhatsApp"
    >
      {/* 🔥 PING */}
      <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping duration-[2500ms]" />
      
      {/* 🔥 GLOW */}
      <div className="absolute inset-0 bg-[#25D366]/50 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

      {/* 🟢 BOTÓN */}
      <div className="
        relative flex items-center justify-center
        w-14 h-14 sm:w-16 sm:h-16   /* 🔥 responsive */
        bg-[#25D366]
        rounded-full
        shadow-[0_10px_40px_rgba(37,211,102,0.3)]
        sm:hover:shadow-[0_15px_50px_rgba(37,211,102,0.6)]
        transition-all duration-300
        sm:group-hover:-translate-y-2
        active:scale-95
      ">
        
        {/* ICON */}
        <svg 
          viewBox="0 0 90 90" 
          className="w-8 h-8 sm:w-9 sm:h-9 fill-white"
        >
          <path d="M90,43.841c0,24.213-19.779,43.841-44.182,43.841c-7.747,0-15.025-1.98-21.357-5.455L0,90l7.975-23.522 C4.133,59.906,1.904,52.135,1.904,43.841C1.904,19.63,21.683,0,45.818,0C70.221,0,90,19.63,90,43.841z M45.818,6.982 c-20.484,0-37.146,16.535-37.146,36.859c0,8.065,2.629,15.534,7.076,21.61L11.107,79.14l13.18-3.863 c6.009,3.92,13.12,6.216,20.781,6.216c20.484,0,37.146-16.538,37.146-36.859C82.214,23.517,65.553,6.982,45.818,6.982z M65.245,52.18 c-0.413-1.636-2.525-2.502-4.148-3.132c-1.619-0.627-2.901-0.906-4.049-0.906c-1.144,0-2.31,0.573-3.111,1.385 c-0.801,0.814-2.121,2.506-2.822,3.308c-0.7,0.802-1.282,1.251-2.433,0.906c-1.151-0.34-4.862-2.107-9.018-6.035 c-3.23-3.061-5.412-6.843-6.052-8.082c-0.64-1.24-0.101-2.029,0.368-2.607c0.395-0.491,0.803-1.143,1.205-1.713 c0.402-0.569,0.59-0.963,0.887-1.61c0.297-0.646,0.147-1.191-0.071-1.636c-0.222-0.443-1.859-4.821-2.622-6.529 c-0.73-1.624-1.503-1.516-2.05-1.516c-0.523,0-1.114,0.016-1.729,0.016c-0.613,0-1.612,0.226-2.454,1.146 c-0.843,0.916-3.218,3.309-3.218,8.069c0,4.761,3.309,9.366,3.774,10.016c0.467,0.649,6.381,10.999,15.894,15.119 c9.511,4.122,10.875,3.483,12.868,3.226c1.993-0.258,6.38-2.642,7.279-5.186C65.658,54.832,65.658,53.816,65.245,52.18z"/>
        </svg>

        {/* 💬 TOOLTIP SOLO DESKTOP */}
        <div className="
          hidden sm:block
          absolute right-20
          bg-[#1A1A1D] border border-white/10
          text-white text-[10px] font-black uppercase tracking-[0.2em]
          px-5 py-3 rounded-xl
          opacity-0 scale-90
          group-hover:opacity-100 group-hover:scale-100
          transition-all duration-300
          pointer-events-none whitespace-nowrap
          shadow-2xl origin-right
        ">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Chatea con nosotros
          </div>
        </div>
      </div>
    </a>
  );
};

export default WhatsAppButton;