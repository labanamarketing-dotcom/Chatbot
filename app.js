const chat = document.getElementById("chat");
const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const quickButtons = document.querySelectorAll(".quick-btn");

const intro = `¡Hola! Soy tu asistente de Pastelería Gourmet 🍰
Puedo ayudarte con:
• Recomendaciones por ocasión y presupuesto.
• Compra rápida en 3 pasos.
• Respuestas a objeciones (precio, envío, tiempos, ingredientes).`;

addMessage(intro, "bot");

quickButtons.forEach((btn) => {
  btn.addEventListener("click", () => handleUserMessage(btn.dataset.msg));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  handleUserMessage(text);
  input.value = "";
});

function handleUserMessage(text) {
  addMessage(text, "user");
  const reply = generateReply(text);
  window.setTimeout(() => addMessage(reply, "bot"), 250);
}

function generateReply(text) {
  const normalized = text.toLowerCase();

  if (normalized.includes("comprar") || normalized.includes("pedido") || normalized.includes("hoy")) {
    return `¡Perfecto! Hagamos tu compra rápida:
1) Elige tamaño: 6, 10 o 15 porciones.
2) Sabor: chocolate belga, vainilla berry o pistacho premium.
3) Entrega: retiro en tienda o envío express.

Si quieres, te recomiendo una opción según presupuesto.`;
  }

  if (normalized.includes("caro") || normalized.includes("precio")) {
    return `Entiendo tu preocupación por el precio 💬
Nuestros productos son artesanales, con ingredientes premium y decoración personalizada.
Para ajustarnos a tu presupuesto, puedo sugerirte:
• Mini cakes gourmet desde $22.
• Caja de 6 postres surtidos desde $18.
• Promos por combos para eventos.

¿Te comparto opciones por rango de precio?`;
  }

  if (normalized.includes("sin azúcar") || normalized.includes("saludable") || normalized.includes("ingredientes")) {
    return `¡Claro! Tenemos línea saludable:
• Cheesecake sin azúcar añadida.
• Brownie keto de cacao 70%.
• Tartaleta sin gluten.

Si tienes alergias, te digo exactamente qué contiene cada opción.`;
  }

  if (normalized.includes("no sé") || normalized.includes("elegir") || normalized.includes("recomienda")) {
    return `Te recomiendo según ocasión:
• Cumpleaños elegante: Red Velvet floral.
• Regalo premium: Box degustación (8 piezas).
• Reunión pequeña: Torta de pistacho 10 porciones.

Dime ocasión + presupuesto y te doy una recomendación exacta.`;
  }

  if (normalized.includes("envío") || normalized.includes("entrega") || normalized.includes("tarda")) {
    return `Trabajamos con entrega programada y express.
• Express: 90-120 min (según zona).
• Programado: franja horaria exacta.
• Envío refrigerado para máxima frescura.

¿En qué zona estás para confirmar tiempo y costo?`;
  }

  return `¡Gracias por escribirnos! ✨
Puedo ayudarte a comprar en minutos y resolver cualquier duda.
Para empezar, dime:
1) Qué deseas (torta, postres o box regalo)
2) Para cuándo lo necesitas
3) Tu presupuesto aproximado`;
}

function addMessage(text, sender) {
  const bubble = document.createElement("div");
  bubble.className = `message ${sender}`;
  bubble.textContent = text;
  chat.appendChild(bubble);
  chat.scrollTop = chat.scrollHeight;
}
