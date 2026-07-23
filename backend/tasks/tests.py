from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.test import APITestCase


class TaskTests(APITestCase):

    def setUp(self):
        self.user = User.objects.create_user(
            username="test",
            password="pass123"
        )

        self.client.force_authenticate(
            user=self.user
        )

    def test_create_task(self):

        response = self.client.post(
            "/api/tasks/",
            {
                "title":"Learn Testing",
                "description":"Practice DRF"
            },
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.assertEqual(
            response.data["title"],
            "Learn Testing"
        )