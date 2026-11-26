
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


class InternshipApplication(models.Model):

    STATUS_CHOICES = [
        ("new", "New"),
        ("reviewing", "Reviewing"),
        ("shortlisted", "Shortlisted"),
        ("accepted", "Accepted"),
        ("rejected", "Rejected"),
    ]

    DOMAIN_CHOICES = [
        # Full Stack Development
        ("Python Full Stack", "Python Full Stack"),
        ("Java Full Stack", "Java Full Stack"),

        # Generative AI
        ("Machine Learning", "Machine Learning"),
        ("Generative AI", "Generative AI"),
        ("LLM", "Large Language Models (LLM)"),
        ("RAG", "Retrieval-Augmented Generation (RAG)"),
        ("AI Agents", "AI Agents"),

        # Data Analytics & Engineering
        ("Python", "Python"),
        ("SQL", "SQL"),
        ("Advanced Excel", "Advanced Excel"),
        ("Power BI", "Power BI"),
        ("Data Engineering", "Data Engineering"),

        # Cloud Computing & DevOps
        ("AWS", "AWS"),
        ("Microsoft Azure", "Microsoft Azure"),
        ("Linux", "Linux"),
        ("Docker", "Docker"),
        ("Kubernetes", "Kubernetes"),
        ("CI/CD", "CI/CD"),

        # Software Testing & QA Automation
        ("Manual Testing", "Manual Testing"),
        ("Selenium", "Selenium"),
        ("Playwright", "Playwright"),
        ("API Testing", "API Testing"),
    ]

    DURATION_CHOICES = [
        ("4 months", "4 months"),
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
