from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Movie, Show, Booking
from .serializers import (
    UserSignupSerializer,
    MovieSerializer,
    ShowSerializer,
    BookingSerializer,
)


class SignupView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSignupSerializer
    permission_classes = [permissions.AllowAny]


class MovieListView(generics.ListAPIView):
    queryset = Movie.objects.all()
    serializer_class = MovieSerializer
    permission_classes = [permissions.AllowAny]


class MovieShowsListView(generics.ListAPIView):
    serializer_class = ShowSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        movie_id = self.kwargs["movie_id"]
        return Show.objects.filter(movie_id=movie_id)


class BookSeatView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, show_id):
        seat_number = request.data.get("seat_number")
        if seat_number is None:
            return Response({"detail": "seat_number is required"}, status=400)

        try:
            seat_number = int(seat_number)
        except ValueError:
            return Response({"detail": "seat_number must be integer"}, status=400)

        show = get_object_or_404(Show, id=show_id)

        if seat_number < 1 or seat_number > show.total_seats:
            return Response({"detail": "Invalid seat number"}, status=400)

        if Booking.objects.filter(
            show=show,
            seat_number=seat_number,
            status=Booking.STATUS_BOOKED,
        ).exists():
            return Response({"detail": "Seat already booked"}, status=400)

        booking = Booking.objects.create(
            user=request.user,
            show=show,
            seat_number=seat_number,
            status=Booking.STATUS_BOOKED,
        )

        return Response(BookingSerializer(booking).data, status=201)


class CancelBookingView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, booking_id):
        booking = get_object_or_404(Booking, id=booking_id)

        if booking.user != request.user:
            return Response({"detail": "Forbidden"}, status=403)

        if booking.status == Booking.STATUS_CANCELLED:
            return Response({"detail": "Already cancelled"}, status=400)

        booking.status = Booking.STATUS_CANCELLED
        booking.save()

        return Response({"detail": "Cancelled"}, status=200)


class MyBookingsView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)
