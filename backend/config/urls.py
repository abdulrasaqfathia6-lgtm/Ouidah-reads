from django.contrib import admin
from django.urls import path
from library import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/books/', views.book_list),
    path('api/members/', views.member_list),
    path('api/loans/', views.loan_list),
    path('api/borrowings/', views.borrow_book),
]