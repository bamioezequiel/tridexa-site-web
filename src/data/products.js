import img39 from "./imageTridexa/39.jpeg"
import img41 from "./imageTridexa/41.png"
import img59 from "./imageTridexa/59.jpeg"
import img60 from "./imageTridexa/60.jpeg"
import img24 from "./imageTridexa/24.jpeg"
import img25 from "./imageTridexa/25.jpeg"
import img26 from "./imageTridexa/26.png"
import img27 from "./imageTridexa/27.png"
import img28 from "./imageTridexa/28.jpg"
import img29 from "./imageTridexa/29.png"
import img30 from "./imageTridexa/30.png"
import img38 from "./imageTridexa/38.png"
import img37 from "./imageTridexa/37.jpeg"
import img2 from "./imageTridexa/2.jpeg"
import img33 from "./imageTridexa/33.png"
import img57 from "./imageTridexa/57.jpeg"

import chopUnPocoDeChisme from "./imageTridexa/chopUnPocoDeChisme.webp"
import llaveroMate from "./imageTridexa/llaveroMate.jpeg"
import llaveroGlobo from "./imageTridexa/llaveroGlobo.jpeg"
import llaveroPulpo from "./imageTridexa/llaveroPulpo.jpeg"
import llaverosVariosArgentina from "./imageTridexa/llaverosVariosArgentina.jpeg"
import llaveroConCopa from "./imageTridexa/llaveroConCopa.jpeg"
import llaveroTipoStanley from "./imageTridexa/47.jpg"
import llaveroApoyaCelular from "./imageTridexa/llaveroApoyaCelular.webp"
import llaveroIniciales from "./imageTridexa/llaveroIniciales.webp"
import llaveroSkeleton from "./imageTridexa/llaveroSkeleton.jpeg"
import llaveroLumilagro from "./imageTridexa/llaveroLumilagro.jpg"
import llaveroMonio from "./imageTridexa/llaveroMonio.jpg"
import llaveroCangrejo from "./imageTridexa/llaveroCangrejo.jpg"
import llaveroBloqueMario from "./imageTridexa/llaveroBloqueMario.jpg"
import cajaFiguritasMundialPremium from "./imageTridexa/cajaFiguritasMundialPremium.jpg"
import cajaFiguritasMundialPremium2 from "./imageTridexa/cajaFiguritasMundialPremium2.jpg"
import cajaFiguritasMundialEstandar from "./imageTridexa/cajaFiguritasMundialEstandar.jpg"
import cajaFiguritasMundialEstandar2 from "./imageTridexa/cajaFiguritasMundialEstandar2.jpg"
import cajaCompactaDorada from "./imageTridexa/cajaCompactaDorada.jpg"
import cajaDeslizanteMundial from "./imageTridexa/cajaDeslizanteMundial.jpg"
import cajaPokemon from "./imageTridexa/cajaPokemon.jpg"

export const products = [
  //-------------------- PASCUA --------------------
  {
    id: 1,
    name: "Canasta Conejita Rayada",
    description: "Canasta de Pascua con textura rayada y diseño adorable.",
    price: 14000,
    discount: 0,
    discountTime: "0hs",
    categories: ["Pascua"],
    trend: false,
    stock: 10,
    dimensions: "Standard",
    image: img24,
    images: [img24],
    colors: [{ name: "Rosa", hex: "#FFC0CB", image: img24 }]
  },
  {
    id: 2,
    name: "Canasta Conejo XL con Orejas",
    description: "Canasta grande ideal para huevos y regalos.",
    price: 17000,
    discount: 0,
    discountTime: "0hs",
    categories: ["Pascua"],
    trend: false,
    stock: 10,
    dimensions: "Grande",
    image: img25,
    images: [img25],
    colors: [{ name: "Blanco", hex: "#FFFFFF", image: img25 }]
  },
  {
    id: 3,
    name: "Canasta Corazón Pascua",
    description: "Diseño en forma de corazón para regalos especiales.",
    price: 13000,
    discount: 0,
    discountTime: "0hs",
    categories: ["Pascua"],
    trend: false,
    stock: 10,
    dimensions: "Standard",
    image: img26,
    images: [img26],
    colors: [
      { name: "Beige", hex: "#F5F5DC", image: img26 },
      { name: "Blanco", hex: "#FFFFFF", image: img26 }
    ]
  },
  {
    id: 4,
    name: "Mini Conejito con Canasta",
    description: "Figura pequeña ideal para souvenir.",
    price: 3000,
    discount: 20,
    discountTime: "0hs",
    categories: ["Pascua"],
    trend: false,
    stock: 10,
    dimensions: "Mini",
    image: img27,
    images: [img27],
    colors: [{ name: "Blanco", hex: "#FFFFFF", image: img27 }]
  },
  {
    id: 5,
    name: "Porta Huevo Conejita Color",
    description: "Soporte para huevo tipo Kinder con diseño colorido.",
    price: 4500,
    discount: 0,
    discountTime: "0hs",
    categories: ["Pascua"],
    trend: false,
    stock: 10,
    dimensions: "Standard",
    image: img28,
    images: [img28],
    colors: [{ name: "Rosa", hex: "#FFC0CB", image: img28 }]
  },
  {
    id: 6,
    name: "Conejita Floral con Canasta",
    description: "Diseño delicado con detalles florales.",
    price: 7000,
    discount: 0,
    discountTime: "0hs",
    categories: ["Pascua"],
    trend: false,
    stock: 10,
    dimensions: "Standard",
    image: img29,
    images: [img29],
    colors: [{ name: "Blanco", hex: "#FFFFFF", image: img29 }]
  },
  {
    id: 7,
    name: "Porta Huevo Sorpresa Conejo",
    description: "Cápsula sorpresa ideal para huevos Kinder.",
    price: 3500,
    discount: 0,
    discountTime: "0hs",
    categories: ["Pascua"],
    trend: false,
    stock: 10,
    dimensions: "Standard",
    image: img30,
    images: [img30],
    colors: [
      { name: "Azul", hex: "#0000FF", image: img30 },
      { name: "Rojo", hex: "#FF0000", image: img30 },
      { name: "Rosa", hex: "#FFC0CB", image: img30 }
    ]
  },

  //-------------------- LLAVEROS --------------------
  {
    id: 8,
    name: "Llavero de Mate",
    description: "Llavero con diseño de mate, simple y elegante.",
    price: 2500,
    discount: 20,
    discountTime: "10 dias",
    categories: ["Llaveros"],
    trend: false,
    stock: 20,
    dimensions: "Standard",
    image: llaveroMate,
    images: [llaveroMate],
    colors: [
      { name: "Negro", hex: "#000000", image: llaveroMate },
      { name: "Beige", hex: "#F5F5DC", image: llaveroMate }
    ]
  },
  {
    id: 9,
    name: "Llavero Perro Globo",
    description: "Llavero con diseño de perro globo, divertido y moderno.",
    price: 2500,
    discount: 20,
    discountTime: "10 dias",
    categories: ["Llaveros"],
    trend: false,
    stock: 20,
    dimensions: "Standard",
    image: llaveroGlobo,
    images: [llaveroGlobo],
    colors: [
      { name: "Amarillo", hex: "#FFD700", image: llaveroGlobo },
      { name: "Rojo", hex: "#FF0000", image: llaveroGlobo },
      { name: "Verde", hex: "#008000", image: llaveroGlobo },
      { name: "Celeste", hex: "#87CEEB", image: llaveroGlobo },
      { name: "Azul", hex: "#0000FF", image: llaveroGlobo },
      { name: "Rosa", hex: "#f86d84", image: llaveroGlobo }
    ]
  },
  {
    id: 10,
    name: "Llavero Esqueleto",
    description: "Diseño minimalista en blanco y negro.",
    price: 2500,
    discount: 20,
    discountTime: "10 dias",
    categories: ["Llaveros"],
    trend: false,
    stock: 20,
    dimensions: "Standard",
    image: llaveroSkeleton,
    images: [llaveroSkeleton],
    colors: [
      { name: "Blanco", hex: "#FFFFFF", image: llaveroSkeleton },
      { name: "Negro", hex: "#000000", image: llaveroSkeleton }
    ]
  },
  {
    id: 11,
    name: "Llavero Copa del Mundo",
    description: "Llavero inspirado en la Copa del Mundo.",
    price: 2500,
    discount: 20,
    discountTime: "10 dias",
    categories: ["Llaveros", "Mundial"],
    trend: true,
    stock: 20,
    dimensions: "Standard",
    image: img33,
    images: [img33],
    colors: [
      { name: "Dorado", hex: "#D4AF37", image: img33 },
      { name: "Verde", hex: "#008000", image: img33 }
    ]
  },
  {
    id: 12,
    name: "Llavero Pulpo Articulado",
    description: "Llavero articulado, divertido y flexible.",
    price: 2500,
    discount: 20,
    discountTime: "10 dias",
    categories: ["Llaveros"],
    trend: false,
    stock: 20,
    dimensions: "Standard",
    image: llaveroPulpo,
    images: [llaveroPulpo],
    colors: [
      { name: "Amarillo", hex: "#FFD700", image: llaveroPulpo },
      { name: "Rojo", hex: "#FF0000", image: llaveroPulpo },
      { name: "Negro", hex: "#000000", image: llaveroPulpo }
    ]
  },
  {
    id: 13,
    name: "Llavero Camiseta Argentina Messi",
    description: "Llavero inspirado en la camiseta de Argentina.",
    price: 2500,
    discount: 20,
    discountTime: "10 dias",
    categories: ["Llaveros", "Mundial"],
    trend: true,
    stock: 20,
    dimensions: "Standard",
    image: img37,
    images: [img37],
    colors: [
      { name: "Celeste", hex: "#87CEEB", image: img37 },
      { name: "Blanco", hex: "#FFFFFF", image: img37 },
      { name: "Negro", hex: "#000000", image: img37 }
    ]
  },
  {
    id: 14,
    name: "Llaveros Argentina Variados",
    description: "Colección de llaveros con temática Argentina.",
    price: 2500,
    discount: 20,
    discountTime: "10 dias",
    categories: ["Llaveros", "Mundial"],
    trend: false,
    stock: 20,
    dimensions: "Standard",
    image: llaverosVariosArgentina,
    images: [llaverosVariosArgentina],
    colors: [
      { name: "Celeste", hex: "#87CEEB", image: llaverosVariosArgentina },
      { name: "Amarillo", hex: "#FFD700", image: llaverosVariosArgentina },
      { name: "Blanco", hex: "#FFFFFF", image: llaverosVariosArgentina }
    ]
  },
  {
    id: 15,
    name: "Llavero Argentina con Copa",
    description: "Diseño de Argentina con la Copa del Mundo.",
    price: 2500,
    discount: 20,
    discountTime: "10 dias",
    categories: ["Llaveros", "Mundial"],
    trend: true,
    stock: 20,
    dimensions: "Standard",
    image: llaveroConCopa,
    images: [llaveroConCopa],
    colors: [
      { name: "Dorado", hex: "#D4AF37", image: llaveroConCopa },
      { name: "Celeste", hex: "#87CEEB", image: llaveroConCopa }
    ]
  },
  {
    id: 16,
    name: "Llavero Vaso Tipo Stanley",
    description: "Incluye compartimento interno.",
    price: 3500,
    discount: 0,
    discountTime: "0hs",
    categories: ["Llaveros"],
    trend: false,
    stock: 20,
    dimensions: "Standard",
    image: llaveroTipoStanley,
    images: [llaveroTipoStanley],
    colors: [
      { name: "Negro", hex: "#000000", image: llaveroTipoStanley },
      { name: "Rosa", hex: "#FFC0CB", image: llaveroTipoStanley }
    ]
  },
  {
    id: 17,
    name: "Llavero Apoya Celular AFA",
    description: "Soporte funcional para celular.",
    price: 3600,
    discount: 10,
    discountTime: "10 dias",
    categories: ["Llaveros", "Mundial"],
    trend: true,
    stock: 20,
    dimensions: "Standard",
    image: img57,
    images: [img57],
    colors: [
      { name: "Celeste", hex: "#87CEEB", image: img57 },
      { name: "Blanco", hex: "#FFFFFF", image: img57 }
    ]
  },
  {
    id: 18,
    name: "Llavero Apoya Celular",
    description: "Llavero multifunción.",
    price: 3500,
    discount: 0,
    discountTime: "0hs",
    categories: ["Llaveros"],
    trend: false,
    stock: 20,
    dimensions: "Standard",
    image: llaveroApoyaCelular,
    images: [llaveroApoyaCelular],
    colors: [
      { name: "Negro", hex: "#000000", image: llaveroApoyaCelular },
      { name: "Rojo", hex: "#FF0000", image: llaveroApoyaCelular }
    ]
  },
  {
    id: 19,
    name: "Llavero con Inicial",
    description: "Llavero personalizado con letra.",
    price: 2500,
    discount: 20,
    discountTime: "10 dias",
    categories: ["Llaveros"],
    trend: false,
    stock: 20,
    dimensions: "Standard",
    image: llaveroIniciales,
    images: [llaveroIniciales],
    colors: [
      { name: "Negro", hex: "#000000", image: llaveroIniciales },
      { name: "Blanco", hex: "#FFFFFF", image: llaveroIniciales }
    ]
  },

  //-------------------- CHOPS / MATES --------------------
  {
    id: 20,
    name: "Chop Copa del Mundo 600ml",
    description: "Chop edición Copa del Mundo con diseño detallado, ideal para fanáticos. Alta resistencia y excelente terminación en impresión 3D.",
    price: 25500,
    discount: 15,
    discountTime: "10 días",
    categories: ["Chop", "Mundial"],
    trend: true,
    stock: 10,
    dimensions: "26.5cm alto • 600ml",
    image: img59,
    images: [img59],
    colors: [{ name: "Dorado Silk", hex: "#D4AF37", image: img59 }]
  },
  {
    id: 21,
    name: "Chop Argentina 500ml",
    description: "Chop inspirado en la selección argentina, diseño limpio y moderno. Perfecto para uso diario o regalo.",
    price: 19500,
    discount: 15,
    discountTime: "10 días",
    categories: ["Chop", "Mundial"],
    trend: true,
    stock: 10,
    dimensions: "500ml",
    image: img39,
    images: [img39],
    colors: [{ name: "Negro", hex: "#000000", image: img39 }]
  },
  {
    id: 22,
    name: "Mate Copa del Mundo",
    description: "Mate temático Copa del Mundo con excelente nivel de detalle. Liviano, resistente y cómodo para el uso diario.",
    price: 15300,
    discount: 15,
    discountTime: "10 días",
    categories: ["Mates", "Mundial"],
    trend: true,
    stock: 10,
    dimensions: "10cm x 13cm",
    image: img60,
    images: [img60],
    colors: [{ name: "Dorado Silk", hex: "#D4AF37", image: img60 }]
  },
  {
    id: 23,
    name: "Chop Boca Juniors 600ml",
    description: "Vaso Chop de Boca Juniors edición especial.",
    price: 19500,
    discount: 0,
    discountTime: "0hs",
    categories: ["Chop"],
    trend: false,
    stock: 10,
    dimensions: "600ml",
    image: img41,
    images: [img41],
    colors: [{ name: "Azul", hex: "#1B365D", image: img41 }]
  },
  {
    id: 24,
    name: "Chop \"La Tóxica\" 600ml",
    description: "Chop divertido con diseño \"La Tóxica\". Ideal para regalos con personalidad.",
    price: 19500,
    discount: 0,
    discountTime: "0hs",
    categories: ["Chop"],
    trend: false,
    stock: 10,
    dimensions: "600ml",
    image: img38,
    images: [img38],
    colors: [{ name: "Rosa", hex: "#FFC0CB", image: img38 }]
  },
  {
    id: 25,
    name: "Chop \"Un Poco de Chisme\" 600ml",
    description: "Chop con frase divertida ideal para compartir momentos y risas.",
    price: 19500,
    discount: 0,
    discountTime: "0hs",
    categories: ["Chop"],
    trend: false,
    stock: 10,
    dimensions: "600ml",
    image: chopUnPocoDeChisme,
    images: [chopUnPocoDeChisme],
    colors: [{ name: "Rosa", hex: "#FFC0CB", image: chopUnPocoDeChisme }]
  },
    {
    id: 26,
    name: "Llavero Termo Lumilagro",
    description: "Llavero inspirado en el clásico termo Lumilagro, práctico y con excelente nivel de detalle.",
    price: 2500,
    discount: 20,
    discountTime: "10 dias",
    categories: ["Llaveros"],
    trend: false,
    stock: 20,
    dimensions: "Estandar",
    image: llaveroLumilagro,
    images: [llaveroLumilagro],
    colors: [
      { name: "Azul", hex: "#0000FF", image: llaveroLumilagro }
    ]
  },
  {
    id: 27,
    name: "Llavero Moño",
    description: "Llavero con diseño de moño, delicado y adorable para decorar llaves o mochilas.",
    price: 2500,
    discount: 20,
    discountTime: "10 dias",
    categories: ["Llaveros"],
    trend: false,
    stock: 20,
    dimensions: "Estandar",
    image: llaveroMonio,
    images: [llaveroMonio],
    colors: [
      { name: "Rosa", hex: "#FFC0CB", image: llaveroMonio }
    ]
  },
  {
    id: 28,
    name: "Llavero Articulado Cangrejo",
    description: "Llavero articulado con forma de cangrejo, flexible y divertido para todas las edades.",
    price: 2500,
    discount: 20,
    discountTime: "10 dias",
    categories: ["Llaveros"],
    trend: false,
    stock: 20,
    dimensions: "Estandar",
    image: llaveroCangrejo,
    images: [llaveroCangrejo],
    colors: [
      { name: "Rojo", hex: "#FF0000", image: llaveroCangrejo }
    ]
  },
    {
    id: 29,
    name: "Llavero Bloque Interrogación Super Mario",
    description: "Llavero inspirado en el icónico bloque de interrogación de Super Mario, ideal para fanáticos gamer.",
    price: 2500,
    discount: 20,
    discountTime: "10 dias",
    categories: ["Llaveros", "Gaming"],
    trend: true,
    stock: 20,
    dimensions: "Estandar",
    image: llaveroBloqueMario,
    images: [llaveroBloqueMario],
    colors: [
      { name: "Amarillo", hex: "#FFD700", image: llaveroBloqueMario }
    ]
  },
    {
    id: 30,
    name: "Porta Figuritas Mundial 2026 Premium",
    description: "Porta figuritas edición Mundial 2026 con diseño premium y relieve detallado de la Copa del Mundo. Ideal para proteger, organizar y transportar tu colección con un acabado moderno y resistente.",
    price: 12000,
    discount: 0,
    discountTime: "0hs",
    categories: ["Caja de Figuritas", "Mundial"],
    trend: true,
    stock: 5,
    dimensions: "Edición Premium",
    image: cajaFiguritasMundialPremium,
    images: [
      cajaFiguritasMundialPremium,
      cajaFiguritasMundialPremium2
    ],
    colors: [
      { name: "Dorado", hex: "#D4AF37", image: cajaFiguritasMundialPremium }
    ]
  },
  {
    id: 31,
    name: "Caja Organizadora Oficial Figuritas Mundial 2026",
    description: "Caja organizadora para figuritas del Mundial 2026 con separadores internos para una mejor clasificación y acceso rápido a tu colección. Diseño práctico, resistente y pensado para almacenar hasta 200 figuritas.",
    price: 9000,
    discount: 0,
    discountTime: "0hs",
    categories: ["Caja de Figuritas", "Mundial"],
    trend: true,
    stock: 5,
    dimensions: "Capacidad para 200 figuritas",
    image: cajaFiguritasMundialEstandar,
    images: [
      cajaFiguritasMundialEstandar,
      cajaFiguritasMundialEstandar2
    ],
    colors: [
      { name: "Negro", hex: "#000000", image: cajaFiguritasMundialEstandar }
    ]
  },
    {
    id: 32,
    name: "Caja Compacta Dorada Mundial 2026",
    description: "Caja compacta edición Mundial 2026 con terminación dorada y sistema de cierre a presión. Ideal para guardar figuritas, cartas o pequeños accesorios de forma segura y organizada.",
    price: 6000,
    discount: 0,
    discountTime: "0hs",
    categories: ["Caja de Figuritas", "Mundial"],
    trend: true,
    stock: 5,
    dimensions: "Compacta",
    image: cajaCompactaDorada,
    images: [cajaCompactaDorada],
    colors: [
      { name: "Dorado", hex: "#D4AF37", image: cajaCompactaDorada }
    ]
  },
  {
    id: 33,
    name: "Caja Deslizante Mundial 2026",
    description: "Caja deslizante temática Mundial 2026 con diseño moderno y apertura suave. Perfecta para organizar figuritas y mantener tu colección protegida en todo momento.",
    price: 5000,
    discount: 0,
    discountTime: "0hs",
    categories: ["Caja de Figuritas", "Mundial"],
    trend: true,
    stock: 5,
    dimensions: "Standard",
    image: cajaDeslizanteMundial,
    images: [cajaDeslizanteMundial],
    colors: [
      { name: "Negro", hex: "#000000", image: cajaDeslizanteMundial }
    ]
  },
    {
    id: 34,
    name: "Caja Pokémon",
    description: "Caja temática Pokémon ideal para guardar cartas, accesorios o pequeños coleccionables. Diseño resistente con excelente terminación y estilo inspirado en el universo Pokémon.",
    price: 5500,
    discount: 0,
    discountTime: "0hs",
    categories: ["Caja de Figuritas", "Gaming"],
    trend: false,
    stock: 5,
    dimensions: "Standard",
    image: cajaPokemon,
    images: [cajaPokemon],
    colors: [
      { name: "Roja", hex: "#FF0000", image: cajaPokemon }
    ]
  },
];