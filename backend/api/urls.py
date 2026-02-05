from django.urls import path
from .views import *
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
  path('login/', TokenObtainPairView.as_view()),
  path('refresh/', TokenRefreshView.as_view()),
 path('register/', register_user),
  
  path('todos/', todo_list_create),          # GET, POST
  path('todos/<int:pk>/', todo_update_delete),  # PUT, DELETE

   
]
