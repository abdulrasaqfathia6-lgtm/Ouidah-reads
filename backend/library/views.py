
import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Book, Member, Loan


def book_list(request):
    books = list(Book.objects.values())
    return JsonResponse({'books': books})


def member_list(request):
    members = list(Member.objects.values())
    return JsonResponse({'members': members})


def loan_list(request):
    loans = list(Loan.objects.values())
    return JsonResponse({'loans': loans})


@csrf_exempt
def borrow_book(request):
    if request.method == 'POST':
        data = json.loads(request.body)

        member = Member.objects.get(id=data['member_id'])
        book = Book.objects.get(id=data['book_id'])

        if book.available:
            Loan.objects.create(member=member, book=book)
            book.available = False
            book.save()

            return JsonResponse(
                {'message': 'Borrowed'},
                status=201
            )

        return JsonResponse(
            {'message': 'This book is already on loan'},
            status=400
        )

    return JsonResponse({'message': 'Invalid request'}, status=405)
