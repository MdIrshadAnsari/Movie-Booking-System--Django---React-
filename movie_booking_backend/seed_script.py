import os
import django
from datetime import datetime, timedelta

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "movie_booking.settings")
django.setup()

from booking.models import Movie, Show


def run():
    print("Clearing old data...")
    Movie.objects.all().delete()
    Show.objects.all().delete()

    print("Creating movies...")
    m1 = Movie.objects.create(title="Avatar", duration_minutes=160)
    m2 = Movie.objects.create(title="Interstellar", duration_minutes=169)
    m3 = Movie.objects.create(title="Inception", duration_minutes=148)

    print("Creating shows...")
    base_time = datetime.now() + timedelta(hours=1)

    movies = [m1, m2, m3]
    for movie in movies:
        for i in range(3):
            Show.objects.create(
                movie=movie,
                screen_name=f"Screen {i+1}",
                date_time=base_time + timedelta(hours=i),
                total_seats=50
            )

    print("Database seed complete!")


if __name__ == "__main__":
    run()
