from django.shortcuts import render
import os
from rest_framework.decorators import api_view,renderer_classes,permission_classes
from django.views.decorators.csrf import csrf_exempt
from rest_framework.response import Response
import joblib
import pandas as pd
from rest_framework.renderers import JSONRenderer
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.parsers import MultiPartParser, FormParser

from .models import CarInput, Car
# from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from .serializers import CarInputSerializer, CarSerializer
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.middleware.csrf import get_token


model = joblib.load('car_price_model.pkl')
@csrf_exempt
@api_view(['POST'])
@renderer_classes([JSONRenderer]) # type: ignore
@permission_classes([IsAuthenticated])

def predict_price(request):
    data = request.data


    car_input = CarInput.objects.create(
        user = request.user,
        Present_Price = data['Present_Price'],
        Kms_Driven = data['Kms_Driven'],
        Fuel_Type = data['Fuel_Type'],
        Transmission = data['Transmission'],
        Seller_Type = data['Seller_Type'],
        Owner = data['Owner'],
        Car_Age = data['Car_Age'],
    )
    # Convert input to DataFrame

    data['Fuel_Type'] = data['Fuel_Type'].capitalize()
    data['Seller_Type'] = data['Seller_Type'].title()
    data['Transmission'] = data['Transmission'].title()
    

    input_df = pd.DataFrame([data])

    # Make prediction
    prediction = model.predict(input_df)[0]

    car_input.predicted_price = prediction
    car_input.save()
    return Response({'predicted_price': round(float(prediction), 2)})
    

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_prediction_history(request):
    # serializer = CarInputSerializer(data=request.data)
    # if serializer.is_valid():
    #     car_input = serializer.save(user=request.user)  # ✅ Save user here
    #     # Add your prediction logic here if needed
    #     return Response(CarInputSerializer(car_input).data, status=201)
    # return Response(serializer.errors, status=400)


    # user = request.user
    # history = CarInput.objects.filter(user=user).order_by('-id')
    # serializer = CarInputSerializer(history, many=True)
    # return Response(serializer.data)

    predictions = CarInput.objects.filter(user=request.user).order_by('-id')
    serializer = CarInputSerializer(predictions, many=True)
    return Response(serializer.data)

# Marketplace Views
@api_view(['GET'])
@permission_classes([AllowAny])
def get_recent_cars(request):
    """Get 6 most recent cars for homepage"""
    cars = Car.objects.all()[:6]
    serializer = CarSerializer(cars, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([AllowAny])
def get_all_cars(request):
    """Get all cars for marketplace page"""
    cars = Car.objects.all()
    serializer = CarSerializer(cars, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([AllowAny])
def get_car_detail(request, car_id):
    """Get specific car details"""
    try:
        car = Car.objects.get(id=car_id)
        serializer = CarSerializer(car)
        return Response(serializer.data)
    except Car.DoesNotExist:
        return Response({'error': 'Car not found'}, status=404)

class CreateCarView(APIView):
    parser_classes = (MultiPartParser, FormParser)
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        serializer = CarSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)

# My Cars Views
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_cars(request):
    """Get all cars listed by the current user"""
    cars = Car.objects.filter(user=request.user).order_by('-created_at')
    serializer = CarSerializer(cars, many=True)
    return Response(serializer.data)

@api_view(['PUT', 'PATCH'])
@permission_classes([IsAuthenticated])
def update_car(request, car_id):
    """Update car details - only by the owner"""
    try:
        car = Car.objects.get(id=car_id, user=request.user)
        serializer = CarSerializer(car, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)
    except Car.DoesNotExist:
        return Response({'error': 'Car not found or you do not have permission to edit'}, status=404)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_car(request, car_id):
    """Delete car - only by the owner"""
    try:
        car = Car.objects.get(id=car_id, user=request.user)
        car.delete()
        return Response({'message': 'Car deleted successfully'}, status=200)
    except Car.DoesNotExist:
        return Response({'error': 'Car not found or you do not have permission to delete'}, status=404)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_prediction_history_entry(request, entry_id):
    """Delete a single prediction history entry by ID (only if owned by user)"""
    try:
        entry = CarInput.objects.get(id=entry_id, user=request.user)
        entry.delete()
        return Response({'message': 'Entry deleted successfully'}, status=200)
    except CarInput.DoesNotExist:
        return Response({'error': 'Entry not found or not allowed'}, status=404)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_all_prediction_history(request):
    """Delete all prediction history entries for the current user"""
    deleted_count, _ = CarInput.objects.filter(user=request.user).delete()
    return Response({'message': f'All history deleted ({deleted_count} entries)'}, status=200)

@api_view(['GET'])
def get_csrf_token(request):
    return Response({'csrfToken': get_token(request)})
