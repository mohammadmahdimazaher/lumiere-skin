from django.urls import path
from .views import SkinConsultationCreateView

urlpatterns = [path("consultations/", SkinConsultationCreateView.as_view(), name="skin-consultation-create")]
