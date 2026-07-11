from django.urls import path

from .views import (
    dashboard_statistics,
    monthly_sales,
    recent_orders,
    top_selling_products,
    low_stock_products,
)

urlpatterns = [
    path(
        "statistics/",
        dashboard_statistics,
        name="dashboard-statistics",
    ),

    path(
        "monthly-sales/",
        monthly_sales,
        name="monthly-sales",
    ),

    path(
        "recent-orders/",
        recent_orders,
        name="recent-orders",
    ),

    path(
        "top-selling-products/",
        top_selling_products,
        name="top-selling-products",
    ),

    path(
        "low-stock-products/",
        low_stock_products,
        name="low-stock-products",
    ),
]