import razorpay

from django.conf import settings


class RazorpayService:

    def __init__(self):
        self.client = razorpay.Client(
            auth=(
                settings.RAZORPAY_KEY_ID,
                settings.RAZORPAY_KEY_SECRET,
            )
        )

    def create_order(self, amount, receipt):
        """
        amount should be in rupees.
        Razorpay expects paise.
        """

        data = {
            "amount": int(amount * 100),
            "currency": "INR",
            "receipt": receipt,
            "payment_capture": 1,
        }

        return self.client.order.create(data=data)

    def verify_signature(
        self,
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
    ):
        try:
            self.client.utility.verify_payment_signature(
                {
                    "razorpay_order_id": razorpay_order_id,
                    "razorpay_payment_id": razorpay_payment_id,
                    "razorpay_signature": razorpay_signature,
                }
            )
            return True
        except Exception:
            return False