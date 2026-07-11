from rest_framework import serializers


class DashboardStatisticsSerializer(serializers.Serializer):
    total_users = serializers.IntegerField()
    total_products = serializers.IntegerField()
    total_orders = serializers.IntegerField()
    total_revenue = serializers.DecimalField(
        max_digits=12,
        decimal_places=2
    )


class MonthlySalesSerializer(serializers.Serializer):
    month = serializers.CharField()
    total_sales = serializers.DecimalField(
        max_digits=12,
        decimal_places=2
    )


class TopProductSerializer(serializers.Serializer):
    product_name = serializers.CharField()
    total_quantity = serializers.IntegerField()


class LowStockSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField()
    stock = serializers.IntegerField()