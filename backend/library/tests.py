
from django.test import TestCase
from .models import Book, Member


class BorrowBookTest(TestCase):

    def setUp(self):
        self.member = Member.objects.create(
            name="Test Member",
            email="test@example.com"
        )

        self.book = Book.objects.create(
            title="Test Book",
            author="Test Author",
            available=False
        )

    def test_cannot_borrow_book_already_on_loan(self):
        response = self.client.post(
            '/api/borrowings/',
            data={
                'member_id': self.member.id,
                'book_id': self.book.id
            },
            content_type='application/json'
        )

        self.assertEqual(response.status_code, 400)

        self.assertEqual(
            response.json()['message'],
            'This book is already on loan'
        )

