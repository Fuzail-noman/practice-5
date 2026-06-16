const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

router.post("/create", async (req, res) => {
  try {
    const {
      name,
      phone,
      city,
      area,
      items,
      total,
      method,
      location,
    } = req.body;

    // Save order in MongoDB
    const order = await Order.create({
      name,
      phone,
      city,
      area,
      items,
      total,
      method,
      location,
    });

    // Create order items text
    const orderItems = items
      .map(
        (item, index) =>
          `${index + 1}. ${item.name}
Price: Rs ${item.price}
Quantity: ${item.quantity}
Subtotal: Rs ${item.price * item.quantity}`
      )
      .join("\n\n");

    // Google Maps link (optional)
    const mapLink = location
      ? `https://www.google.com/maps?q=${location.lat},${location.lng}`
      : "No Location";

    // Complete WhatsApp message
    const message = `
🛍 NEW ORDER RECEIVED

👤 Name: ${name}
📞 Phone: ${phone}
🏙 City: ${city}
📍 Area: ${area}

📦 Ordered Items:
${orderItems}

💰 Total: Rs ${total}

📍 Location:
${mapLink}
`;

    const whatsappNumber = "923342404333"; // Apna WhatsApp number

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    res.json({
      success: true,
      whatsappURL,
      order,
    });
  } catch (err) {
    console.log("ORDER ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

module.exports = router;