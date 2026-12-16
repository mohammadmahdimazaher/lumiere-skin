from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from .serializers import SkinConsultationSerializer


class SkinConsultationThrottle(AnonRateThrottle):
    rate = "10/hour"


class SkinConsultationCreateView(generics.CreateAPIView):
    serializer_class = SkinConsultationSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    throttle_classes = [SkinConsultationThrottle]

    def perform_create(self, serializer):
        user = self.request.user if self.request.user.is_authenticated else None
        serializer.save(user=user)

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response({"message": "درخواست شما با موفقیت ثبت شد. در ادامه با شما تماس خواهیم گرفت."}, status=status.HTTP_201_CREATED)
