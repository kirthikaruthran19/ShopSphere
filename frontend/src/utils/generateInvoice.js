import { jsPDF } from "jspdf";

const generateInvoice = (order) => {
  const doc = new jsPDF("p", "mm", "a4");

  const pageWidth = doc.internal.pageSize.getWidth();

  const subtotal = order.products.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const gst = subtotal * 0.18;
  const shipping = 0;
  const grandTotal = subtotal + gst + shipping;

  let y = 20;

  // ==========================
  // Header
  // ==========================

  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, pageWidth, 32, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.text("ShopSphere", 20, 18);

  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Premium Shopping Invoice", 20, 26);

  doc.setTextColor(0, 0, 0);

  y = 45;

  // ==========================
  // Invoice Details
  // ==========================

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Invoice Details", 20, y);

  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);

  doc.text(`Invoice No : INV-${order.orderId}`, 20, y);
  y += 7;

  doc.text(`Order ID : ${order.orderId}`, 20, y);
  y += 7;

  doc.text(`Date : ${order.date}`, 20, y);
  y += 7;

  doc.text(`Order Status : ${order.status}`, 20, y);

  // ==========================
  // Customer
  // ==========================

  y += 18;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Customer Information", 20, y);

  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);

  doc.text(`Name : ${order.customer.fullName}`, 20, y);
  y += 7;

  doc.text(`Email : ${order.customer.email}`, 20, y);
  y += 7;

  doc.text(`Phone : ${order.customer.phone}`, 20, y);
  y += 7;

  doc.text(`Address : ${order.customer.address}`, 20, y);
  y += 7;

  doc.text(
    `${order.customer.city}, ${order.customer.state} - ${order.customer.zipCode}`,
    20,
    y
  );

  // ==========================
  // Products
  // ==========================

  y += 18;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Products", 20, y);

  y += 8;

  doc.setFillColor(235, 239, 245);
  doc.rect(20, y, 170, 8, "F");

  doc.setFontSize(11);

  doc.text("Product", 22, y + 5);
  doc.text("Qty", 110, y + 5);
  doc.text("Price", 135, y + 5);
  doc.text("Total", 170, y + 5);

  y += 14;

  doc.setFont("helvetica", "normal");

  order.products.forEach((item) => {
    const total = item.price * item.quantity;

    doc.text(item.name.substring(0, 32), 22, y);

    doc.text(String(item.quantity), 112, y);

    doc.text(`Rs. ${item.price.toLocaleString()}`, 135, y);

    doc.text(
      `Rs. ${total.toLocaleString()}`,
      170,
      y,
      { align: "left" }
    );

    y += 8;
  });

  // ==========================
  // Totals
  // ==========================

  y += 5;

  doc.line(120, y, 190, y);

  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);

  doc.text("Subtotal", 120, y);
  doc.text(`Rs. ${subtotal.toLocaleString()}`, 190, y, {
    align: "right",
  });

  y += 8;

  doc.text("GST (18%)", 120, y);
  doc.text(`Rs. ${gst.toFixed(0)}`, 190, y, {
    align: "right",
  });

  y += 8;

  doc.text("Shipping", 120, y);
  doc.text("Free", 190, y, {
    align: "right",
  });

  y += 10;

  doc.setDrawColor(150);
  doc.line(120, y - 5, 190, y - 5);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);

  doc.text("Grand Total", 120, y);

  doc.text(`Rs. ${grandTotal.toFixed(0)}`, 190, y, {
    align: "right",
  });

  // ==========================
  // Payment
  // ==========================

  y += 20;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Payment Information", 20, y);

  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);

  doc.text(
    `Payment Method : ${order.paymentMethod}`,
    20,
    y
  );

  y += 7;

  doc.text(
    `Payment Status : ${order.paymentStatus}`,
    20,
    y
  );

  // ==========================
  // Footer
  // ==========================

  y += 20;

  doc.setDrawColor(220);
  doc.line(20, y, 190, y);

  y += 12;

  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");

  doc.text(
    "Thank you for shopping with ShopSphere!",
    pageWidth / 2,
    y,
    {
      align: "center",
    }
  );

  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  doc.text(
    "This is a computer-generated invoice and does not require a signature.",
    pageWidth / 2,
    y,
    {
      align: "center",
    }
  );

  y += 6;

  doc.text(
    "www.shopsphere.com",
    pageWidth / 2,
    y,
    {
      align: "center",
    }
  );

  doc.save(`Invoice-${order.orderId}.pdf`);
};

export default generateInvoice;