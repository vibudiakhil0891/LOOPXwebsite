
import uuid
from django.db import models


class ContactEnquiry(models.Model):
    INTEREST_CHOICES = [
        ("software", "Software Development"),
        ("web", "Web Development"),
        ("mobile", "Mobile App Development"),
        ("product", "Product Development"),
        ("staffing", "IT Staffing & Recruitment"),
        ("internship", "Internships"),
        ("other", "Other"),
    ]

    STATUS_CHOICES = [
        ("new", "New"),
        ("in_progress", "In Progress"),
        ("contacted", "Contacted"),
        ("closed", "Closed"),
    ]

    name = models.CharField(max_length=150)
    email = models.EmailField()
    interest = models.CharField(
        max_length=30,
        choices=INTEREST_CHOICES,
        default="other",
    )
    message = models.TextField()
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="new",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.email}"

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Contact Enquiry"
        verbose_name_plural = "Contact Enquiries"


class ProjectQuote(models.Model):
    STATUS_CHOICES = [
        ("new", "New"),
        ("reviewing", "Reviewing"),
        ("contacted", "Contacted"),
        ("approved", "Approved"),
        ("rejected", "Rejected"),
    ]

    reference = models.UUIDField(
        default=uuid.uuid4,
        unique=True,
        editable=False,
    )
    full_name = models.CharField(max_length=150)
    email = models.EmailField()
    project_type = models.CharField(max_length=100)
    service = models.CharField(max_length=100, blank=True)
    features = models.JSONField(default=list, blank=True)

    estimated_min = models.DecimalField(
        max_digits=12,
        decimal_places=2,
    )
    estimated_max = models.DecimalField(
        max_digits=12,
        decimal_places=2,
    )
    currency = models.CharField(max_length=3, default="INR")

    target_budget = models.CharField(max_length=50, blank=True)
    customer_bid = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        null=True,
        blank=True,
    )
    target_timeline = models.CharField(max_length=100, blank=True)
    description = models.TextField(blank=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="new",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.reference} - {self.full_name}"

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Project Quote"
        verbose_name_plural = "Project Quotes"


class InternshipApplication(models.Model):
    STATUS_CHOICES = [
        ("new", "New"),
        ("reviewing", "Reviewing"),
        ("shortlisted", "Shortlisted"),
        ("accepted", "Accepted"),
        ("rejected", "Rejected"),
    ]

    DOMAIN_CHOICES = [
        ("Web Development", "Web Development"),
        ("Software Development", "Software Development"),
        ("Mobile App Development", "Mobile App Development"),
        ("Python/Django", "Python / Django"),
        ("UI/UX", "UI/UX Design"),
        ("QA", "QA & Testing"),
        ("AI & Data", "AI & Data"),
        ("Other", "Other"),
    ]

    DURATION_CHOICES = [
        ("1 month", "1 month"),
        ("2 months", "2 months"),
        ("3 months", "3 months"),
        ("6 months", "6 months"),
    ]

    full_name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    college = models.CharField(max_length=200)
    degree = models.CharField(max_length=100)
    graduation_year = models.PositiveSmallIntegerField()

    domain = models.CharField(
        max_length=50,
        choices=DOMAIN_CHOICES,
    )
    duration = models.CharField(
        max_length=20,
        choices=DURATION_CHOICES,
    )
    cover_letter = models.TextField(blank=True)

    resume = models.FileField(
        upload_to="internship_resumes/",
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="new",
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.full_name} - {self.domain}"

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Internship Application"
        verbose_name_plural = "Internship Applications"
