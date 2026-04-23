from rest_framework import serializers
from .models import CarInput, Car

class CarInputSerializer(serializers.ModelSerializer):
    class Meta:
        model = CarInput
        fields = '__all__'

class CarSerializer(serializers.ModelSerializer):
    user_username = serializers.CharField(source='user.username', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = Car
        fields = '__all__'
        read_only_fields = ('user', 'created_at', 'updated_at')
