from io import BytesIO

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    Image,
)


def generate_invoice(order):

    buffer = BytesIO()

    document = SimpleDocTemplate(buffer)

    styles = getSampleStyleSheet()

    story = []
    # ShopSphere Logo
    logo = Image(
    "media/logo.png",
    width=1.2 * inch,
    height=1.2 * inch,
)
    title = styles["Heading1"]
    title.alignment = TA_CENTER

    story.append(
        Paragraph("ShopSphere", title)
    )

    story.append(
        Paragraph(
            "<b>INVOICE</b>",
            styles["Heading2"],
        )
    )

    story.append(Spacer(1, 0.25 * inch))

    story.append(
        Paragraph(
            f"<b>Invoice No:</b> #{order.id}",
            styles["Normal"],
        )
    )

    story.append(
        Paragraph(
            f"<b>Customer:</b> {order.user.full_name}",
            styles["Normal"],
        )
    )

    story.append(
        Paragraph(
            f"<b>Email:</b> {order.user.email}",
            styles["Normal"],
        )
    )

    story.append(
        Paragraph(
            f"<b>Payment Status:</b> {order.payment_status}",
            styles["Normal"],
        )
    )

    story.append(
        Paragraph(
            f"<b>Order Status:</b> {order.order_status}",
            styles["Normal"],
        )
    )

    story.append(Spacer(1, 0.3 * inch))

    data = [
        ["Product", "Qty", "Price", "Subtotal"]
    ]

    for item in order.items.all():

        data.append(
            [
                item.product_name,
                str(item.quantity),
                f"₹{item.price}",
                f"₹{item.subtotal}",
            ]
        )

    table = Table(data)

    table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.darkblue),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),

                ("GRID", (0, 0), (-1, -1), 1, colors.grey),

                ("BACKGROUND", (0, 1), (-1, -1), colors.beige),

                ("ALIGN", (1, 1), (-1, -1), "CENTER"),

                ("BOTTOMPADDING", (0, 0), (-1, 0), 12),
            ]
        )
    )

    story.append(table)

    story.append(Spacer(1, 0.4 * inch))

    story.append(
        Paragraph(
            f"<b>Subtotal:</b> ₹{order.subtotal}",
            styles["Normal"],
        )
    )

    story.append(
        Paragraph(
            f"<b>Discount:</b> ₹{order.discount}",
            styles["Normal"],
        )
    )

    story.append(
        Paragraph(
            f"<b>GST:</b> ₹{order.tax}",
            styles["Normal"],
        )
    )

    story.append(
        Paragraph(
            f"<b>Shipping:</b> ₹{order.shipping_charge}",
            styles["Normal"],
        )
    )

    story.append(
        Paragraph(
            f"<b>Total Amount:</b> ₹{order.total_amount}",
            styles["Heading2"],
        )
    )

    story.append(Spacer(1, 0.3 * inch))

    story.append(
        Paragraph(
            "Thank you for shopping with ShopSphere.",
            styles["Heading3"],
        )
    )

    document.build(story)

    pdf = buffer.getvalue()

    buffer.close()

    return pdf