from django.urls import path
from .views import (
    ContactCreateView,
    ContactListView,
    ContactDetailView,
)

urlpatterns = [
    path(
        "contact/",
        ContactCreateView.as_view(),
        name="contact-create",
    ),
    path(
        "contact/list/",
        ContactListView.as_view(),
        name="contact-list",
    ),
    path(
        "contact/<int:pk>/",
        ContactDetailView.as_view(),
        name="contact-detail",
    ),
]