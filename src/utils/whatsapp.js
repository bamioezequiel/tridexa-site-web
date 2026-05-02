export const getWhatsAppLink = (product, selectedColor) => {
  const phone = "541153262729"; // 🔁 REEMPLAZAR POR TU NÚMERO

  const message = `
Hola! Me interesa este producto:
${product.name}
${selectedColor ? `Color: ${selectedColor.name}` : ""}
Precio: $${product.price}

¿Está disponible para entrega rápida?
`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};

export const generateWhatsAppLink = (cart) => {
  if (!cart || cart.length === 0) return "#";

  const phone = "541153262729";
  
  // Encabezado con estilo
  const header = `🚀 *NUEVO PEDIDO - TRIDEXA 3D LAB*\n`;
  const divider = `________________________________\n\n`;

  // Cuerpo del mensaje (Productos)
  const message = cart
    .map((item, index) => {
      const colorName = item.selectedColor?.name || "Estándar";
      const subtotal = (item.price * item.quantity).toLocaleString("es-AR");
      
      return `*${index + 1}. ${item.name.toUpperCase()}*
• Color: ${colorName}
• Cantidad: ${item.quantity}
• Subtotal: *$${subtotal}*`;
    })
    .join("\n\n");

  // Cálculo del total
  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // Footer con total y cierre
  const footer = `\n\n${divider}💰 *TOTAL ESTIMADO: $${total.toLocaleString("es-AR")}*
${divider}`;

  const fullMessage = `${header}${divider}${message}${footer}`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(fullMessage)}`;
};