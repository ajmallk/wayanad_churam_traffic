from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def get_location(request):
    return Response({
        'name': 'Wayanad Churam (Thamarassery Churam)',
        'lat': 11.5033,
        'lng': 76.0152,
        'zoom': 13
    })
