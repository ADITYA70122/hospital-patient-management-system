from django.db import models
from django.core.validators import RegexValidator

# Create your models here.
class Patient(models.Model):
    
    GENDER_CHOICES = [
        ("Male", "Male"),
        ("Female", "Female"),
        ("Others", "Others"),
    ]
    
    STATUS_CHOICES = [
        ("Admitted", "Admitted"),
        ("Discharged", "Discharged"),
        ("Under Observation", "Under Observation"),
    ]
    
    DEPARTMENT_CHOICES = [
        ("Cardiology","Cardiology"),
        ("Neurology", "Neurology"),
        ("Orthopedics", "Orthopedics"),
        ("General Medicine", "General Medicine"),
    ]
    
    
    patientName = models.CharField(max_length=100)
    age = models.PositiveIntegerField()
    gender = models.CharField(
        max_length=10,
        choices=GENDER_CHOICES
    )
    doctorName = models.CharField(max_length=100)
    department = models.CharField(
        max_length=30,
        choices=DEPARTMENT_CHOICES
    )
    mobileNo = models.CharField(
        max_length=10,
        validators=[
            RegexValidator(
                regex=r"^[6-9]\d{9}$",
                message="Enter a valid 10-digit mobile number."
                )
            ]
        )
    
    email = models.EmailField(unique=True)
    status = models.CharField(
        max_length=25,
        choices=STATUS_CHOICES,
    )
    
    created_at = models.DateTimeField(auto_now_add = True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = "patients"
        ordering = ["id"]
        verbose_name = "Patient"
        verbose_name_plural = "Patients"
    
    def __str__(self):
        return f"{self.id}-{self.patientName}"