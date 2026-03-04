export default async function handler(req, res) {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ error: "Método no permitido" });
    }

    const {
      nombre,
      apellidos,
      telefono,
      email,
      ubicacion,
      producto,
      detalles
    } = req.body;

    const mensaje = `
?? *NUEVO PEDIDO: TOLDOS DANIEL*

?? *Cliente:* ${nombre} ${apellidos}
?? *Teléfono:* ${telefono}
?? *Email:* ${email}
?? *Ubicación:* ${ubicacion}
?? *Producto a instalar:* ${producto}
?? *Detalles:* ${detalles}
    `;

    const mensajeCodificado = encodeURIComponent(mensaje);

    const phone = "34699818888";
    const apikey = "8576171";

    const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&apikey=${apikey}&text=${mensajeCodificado}`;

    const response = await fetch(url);

    if (!response.ok) {
      return res.status(500).json({ error: "Error enviando WhatsApp" });
    }

    return res.status(200).json({ success: true, message: "WhatsApp enviado correctamente" });

  } catch (error) {
    return res.status(500).json({ error: "Error interno", details: error.message });
  }
}
