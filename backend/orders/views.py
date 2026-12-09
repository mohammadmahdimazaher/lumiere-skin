from django.db import transaction
from django.db.models import F
from rest_framework import mixins, permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from catalog.models import Product\nfrom .models import Order
from .serializers import CreateOrderSerializer, OrderSerializer


class OrderViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, mixins.CreateModelMixin, viewsets.GenericViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = OrderSerializer

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related("items")

    def get_serializer_class(self):
        if self.action == "create":
            return CreateOrderSerializer
        return OrderSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        order = serializer.save()
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"])
    def cancel(self, request, pk=None):
        with transaction.atomic():
            order = Order.objects.select_for_update().filter(user=request.user).filter(pk=pk).first()
            if order is None:
                return Response({"detail": "سفارش پیدا نشد."}, status=status.HTTP_404_NOT_FOUND)
            if order.status != Order.Status.PENDING or order.payment_status != Order.PaymentStatus.PENDING:
                return Response({"detail": "این سفارش دیگر قابل لغو نیست."}, status=status.HTTP_400_BAD_REQUEST)
            for item in order.items.all():
                from catalog.models import Product
                Product.objects.filter(pk=item.product_id).update(stock=F("stock") + item.quantity)
            order.status = Order.Status.CANCELLED
            order.save(update_fields=["status", "updated_at"])
        return Response(OrderSerializer(order).data)
