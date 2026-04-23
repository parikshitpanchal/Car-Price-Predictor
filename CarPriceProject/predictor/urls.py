from django.urls import path
from . import views
from .views import user_prediction_history

urlpatterns = [
     path('predict/', views.predict_price, name='predict_price'),
     path('history/', views.user_prediction_history, name='user-history'),
     path('history/<int:entry_id>/delete/', views.delete_prediction_history_entry, name='delete-history-entry'),
     path('history/delete_all/', views.delete_all_prediction_history, name='delete-all-history'),
     # Marketplace URLs
     path('cars/recent/', views.get_recent_cars, name='recent-cars'),
     path('cars/all/', views.get_all_cars, name='all-cars'),
     path('cars/<int:car_id>/', views.get_car_detail, name='car-detail'),
     path('cars/create/', views.CreateCarView.as_view(), name='create-car'),
     # My Cars URLs
     path('cars/my/', views.get_user_cars, name='user-cars'),
     path('cars/<int:car_id>/update/', views.update_car, name='update-car'),
     path('cars/<int:car_id>/delete/', views.delete_car, name='delete-car'),
]
