from django.db import models


class Skill(models.Model):
    class Category(models.TextChoices):
        LANGUAGE = 'LANG', 'Language'
        FRAMEWORK = 'FRAME', 'Framework / Library'
        DATA = 'DATA', 'Data / Storage'
        TOOLING = 'TOOL', 'Tooling'

    name = models.CharField(max_length=60)
    category = models.CharField(max_length=5, choices=Category.choices, default=Category.LANGUAGE)
    proficiency = models.PositiveSmallIntegerField(default=80, help_text='0-100, used for the meter bars')
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['order', 'name']

    def __str__(self):
        return self.name


class Project(models.Model):
    class Status(models.TextChoices):
        LIVE = 'LIVE', 'Live'
        PROTOTYPE = 'PROTO', 'Prototype'
        RESEARCH = 'RSRCH', 'Research'
        ARCHIVED = 'ARCH', 'Archived'

    title = models.CharField(max_length=120)
    slug = models.SlugField(max_length=140, unique=True)
    year = models.PositiveSmallIntegerField()
    status = models.CharField(max_length=5, choices=Status.choices, default=Status.LIVE)
    tagline = models.CharField(max_length=200)
    tech_stack = models.JSONField(default=list, help_text='List of tech strings')
    highlights = models.JSONField(default=list, help_text='List of bullet-point strings')
    order = models.PositiveSmallIntegerField(default=0)
    featured = models.BooleanField(default=False)
    repo_url = models.URLField(blank=True)
    demo_url = models.URLField(blank=True)

    class Meta:
        ordering = ['order', '-year']

    def __str__(self):
        return f'{self.title} ({self.year})'


class EducationEntry(models.Model):
    institution = models.CharField(max_length=200)
    credential = models.CharField(max_length=200)
    start_year = models.PositiveSmallIntegerField()
    end_year = models.PositiveSmallIntegerField()
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['order', '-end_year']
        verbose_name_plural = 'Education entries'

    def __str__(self):
        return f'{self.credential} — {self.institution}'


class ContactMessage(models.Model):
    name = models.CharField(max_length=120)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} <{self.email}> @ {self.created_at:%Y-%m-%d %H:%M}'
