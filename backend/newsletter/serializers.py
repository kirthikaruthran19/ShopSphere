from rest_framework import serializers
from .models import NewsletterSubscriber


class NewsletterSerializer(serializers.ModelSerializer):

    class Meta:
        model = NewsletterSubscriber
        fields = "__all__"
        read_only_fields = (
            "id",
            "subscribed_at",
            "is_active",
        )