from rest_framework import filters, viewsets
from rest_framework.permissions import AllowAny
from .models import Product
from .serializers import ProductSerializer
class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = ProductSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["name","subtitle","description","category"]
    ordering_fields = ["price","created_at"]
    ordering = ["-created_at"]
    def get_queryset(self):
        return Product.objects.filter(is_active=True)
