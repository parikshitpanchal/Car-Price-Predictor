from django.db import models
from django.contrib.auth.models import User

class CarInput(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    Present_Price = models.FloatField()
    Kms_Driven = models.IntegerField()
    Fuel_Type = models.CharField(max_length=20)
    Transmission = models.CharField(max_length=20)
    Seller_Type = models.CharField(max_length=20)
    Owner = models.IntegerField()
    Car_Age = models.IntegerField()
    predicted_price = models.FloatField(null=True, blank=True) 

    def __str__(self):
         user_display = self.user.username if self.user else "Unknown User"
         return f"{user_display} - {self.Fuel_Type} - {self.Transmission} - {self.Present_Price}"
        #  return f"{self.user.username} - {self.Fuel_Type} - {self.Transmission} - {self.Present_Price}"

class Car(models.Model):
    FUEL_CHOICES = [
        ('Petrol', 'Petrol'),
        ('Diesel', 'Diesel'),
        ('CNG', 'CNG'),
        ('Electric', 'Electric'),
        ('Hybrid', 'Hybrid'),
    ]
    
    TRANSMISSION_CHOICES = [
        ('Manual', 'Manual'),
        ('Automatic', 'Automatic'),
    ]
    
    SELLER_TYPE_CHOICES = [
        ('Individual', 'Individual'),
        ('Dealer', 'Dealer'),
        ('Trustmark Dealer', 'Trustmark Dealer'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    car_name = models.CharField(max_length=100)
    model_year = models.IntegerField()
    fuel_type = models.CharField(max_length=20, choices=FUEL_CHOICES)
    transmission = models.CharField(max_length=20, choices=TRANSMISSION_CHOICES)
    seller_type = models.CharField(max_length=20, choices=SELLER_TYPE_CHOICES)
    owner = models.IntegerField(default=1)
    kms_driven = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)  # Price in Lakhs
    description = models.TextField()
    contact_number = models.CharField(max_length=15, blank=True, null=True)
    image1 = models.ImageField(upload_to='car_images/', blank=True, null=True)
    image2 = models.ImageField(upload_to='car_images/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.car_name} - {self.model_year} - ₹{self.price}L"
    
    class Meta:
        ordering = ['-created_at']
