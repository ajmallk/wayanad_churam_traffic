from django.urls import path
from . import views

urlpatterns = [
    path('location/', views.get_location, name='get_location'),
]
